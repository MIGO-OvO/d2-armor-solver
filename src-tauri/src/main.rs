#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use futures_util::StreamExt;
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::io::Write;
use std::path::PathBuf;
use std::process::Command;
use std::sync::Mutex;
use std::time::Duration;
use tauri::Emitter;

const GITHUB_RELEASE_API: &str =
    "https://api.github.com/repos/MIGO-OvO/d2-armor-solver/releases/latest";
const INSTALLER_ASSET_NAME: &str = "d2-armor-solver-windows-x64-setup.exe";
const CHECKSUMS_ASSET_NAME: &str = "SHA256SUMS.txt";

struct PendingUpdate {
    installer_path: PathBuf,
}

#[derive(Default)]
struct UpdaterState(Mutex<Option<PendingUpdate>>);

#[derive(Debug, Deserialize)]
struct GitHubAsset {
    name: String,
    browser_download_url: String,
    size: u64,
}

#[derive(Debug, Deserialize)]
struct GitHubRelease {
    tag_name: String,
    html_url: String,
    #[serde(default)]
    body: String,
    #[serde(default)]
    draft: bool,
    #[serde(default)]
    prerelease: bool,
    #[serde(default)]
    assets: Vec<GitHubAsset>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct UpdateCheckResult {
    current_version: String,
    latest_version: String,
    update_available: bool,
    release_url: String,
    release_notes: String,
    download_url: Option<String>,
    checksums_url: Option<String>,
    asset_size: Option<u64>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct UpdateProgressEvent {
    version: String,
    downloaded: u64,
    total: Option<u64>,
    percent: u8,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct DownloadedUpdate {
    version: String,
    verified: bool,
}

fn parse_semver_tag(tag: &str) -> Option<semver::Version> {
    let trimmed = tag.trim();
    let stripped = trimmed.strip_prefix('v').or_else(|| trimmed.strip_prefix('V')).unwrap_or(trimmed);
    semver::Version::parse(stripped).ok()
}

fn is_newer_version(current: &str, candidate: &str) -> bool {
    match (parse_semver_tag(current), parse_semver_tag(candidate)) {
        (Some(cur), Some(cand)) => cand.pre.is_empty() && cand > cur,
        _ => false,
    }
}

fn is_allowed_github_download_url(raw_url: &str) -> bool {
    let Ok(parsed) = tauri::Url::parse(raw_url) else {
        return false;
    };
    if parsed.scheme() != "https" {
        return false;
    }
    matches!(
        parsed.host_str(),
        Some(
            "github.com"
                | "api.github.com"
                | "objects.githubusercontent.com"
                | "release-assets.githubusercontent.com"
        )
    )
}

fn parse_sha256_for_asset(sums_text: &str, asset_name: &str) -> Option<String> {
    for line in sums_text.lines() {
        let trimmed = line.trim();
        if trimmed.is_empty() {
            continue;
        }
        let mut parts = trimmed.split_whitespace();
        let Some(hash) = parts.next() else {
            continue;
        };
        let Some(name) = parts.next() else {
            continue;
        };
        let clean_name = name.trim_start_matches('*');
        let is_hex_64 = hash.len() == 64 && hash.bytes().all(|b| b.is_ascii_hexdigit());
        if is_hex_64 && clean_name == asset_name {
            return Some(hash.to_ascii_lowercase());
        }
    }
    None
}

fn sanitize_version_for_filename(version: &str) -> String {
    version
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '.' || c == '-' { c } else { '_' })
        .collect()
}

fn build_github_client(timeout_secs: u64) -> Result<reqwest::Client, String> {
    let redirect_policy = reqwest::redirect::Policy::custom(|attempt| {
        if attempt.previous().len() > 8 {
            return attempt.error("Too many redirects while downloading update");
        }
        if is_allowed_github_download_url(attempt.url().as_str()) {
            attempt.follow()
        } else {
            attempt.error("Blocked redirect outside allowed GitHub hosts")
        }
    });
    reqwest::Client::builder()
        .user_agent(format!("d2-armor-solver/{}", env!("CARGO_PKG_VERSION")))
        .timeout(Duration::from_secs(timeout_secs))
        .redirect(redirect_policy)
        .build()
        .map_err(|err| format!("Failed to initialize HTTP client: {err}"))
}

#[tauri::command]
fn get_app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

#[tauri::command]
async fn check_github_update() -> Result<UpdateCheckResult, String> {
    let current = env!("CARGO_PKG_VERSION").to_string();
    let client = build_github_client(15)?;
    let response = client
        .get(GITHUB_RELEASE_API)
        .header("Accept", "application/vnd.github+json")
        .send()
        .await
        .map_err(|err| format!("GitHub release request failed: {err}"))?;

    if !response.status().is_success() {
        return Err(format!("GitHub API returned HTTP {}", response.status()));
    }

    let release: GitHubRelease = response
        .json()
        .await
        .map_err(|err| format!("Failed to parse GitHub release metadata: {err}"))?;

    if release.draft || release.prerelease {
        return Ok(UpdateCheckResult {
            current_version: current.clone(),
            latest_version: current,
            update_available: false,
            release_url: release.html_url,
            release_notes: String::new(),
            download_url: None,
            checksums_url: None,
            asset_size: None,
        });
    }

    let latest = parse_semver_tag(&release.tag_name)
        .map(|v| v.to_string())
        .unwrap_or_else(|| release.tag_name.trim_start_matches('v').to_string());
    let installer = release
        .assets
        .iter()
        .find(|asset| asset.name == INSTALLER_ASSET_NAME && is_allowed_github_download_url(&asset.browser_download_url));
    let checksums = release
        .assets
        .iter()
        .find(|asset| asset.name == CHECKSUMS_ASSET_NAME && is_allowed_github_download_url(&asset.browser_download_url));

    let update_available = is_newer_version(&current, &latest) && installer.is_some();

    Ok(UpdateCheckResult {
        current_version: current,
        latest_version: latest,
        update_available,
        release_url: release.html_url,
        release_notes: release.body,
        download_url: installer.map(|a| a.browser_download_url.clone()),
        checksums_url: checksums.map(|a| a.browser_download_url.clone()),
        asset_size: installer.map(|a| a.size),
    })
}

#[tauri::command]
async fn download_github_update(
    app: tauri::AppHandle,
    state: tauri::State<'_, UpdaterState>,
    version: String,
    download_url: String,
    checksums_url: Option<String>,
) -> Result<DownloadedUpdate, String> {
    if !is_allowed_github_download_url(&download_url) {
        return Err("Refused update download outside GitHub release hosts".to_string());
    }
    if let Some(ref sums_url) = checksums_url {
        if !is_allowed_github_download_url(sums_url) {
            return Err("Refused checksums download outside GitHub release hosts".to_string());
        }
    }

    let client = build_github_client(300)?;

    let expected_sha256 = if let Some(sums_url) = checksums_url {
        match client.get(&sums_url).send().await {
            Ok(resp) if resp.status().is_success() => resp
                .text()
                .await
                .ok()
                .and_then(|text| parse_sha256_for_asset(&text, INSTALLER_ASSET_NAME)),
            _ => None,
        }
    } else {
        None
    };

    let response = client
        .get(&download_url)
        .send()
        .await
        .map_err(|err| format!("Failed to download update installer: {err}"))?;

    if !response.status().is_success() {
        return Err(format!("Installer download returned HTTP {}", response.status()));
    }

    let total = response.content_length();
    let updates_dir = std::env::temp_dir().join("d2-armor-solver-updates");
    std::fs::create_dir_all(&updates_dir)
        .map_err(|err| format!("Unable to create updates directory: {err}"))?;
    let safe_version = sanitize_version_for_filename(&version);
    let target_path = updates_dir.join(format!("d2-armor-solver-{safe_version}-setup.exe"));

    let mut file = std::fs::File::create(&target_path)
        .map_err(|err| format!("Unable to create installer file: {err}"))?;
    let mut hasher = Sha256::new();
    let mut downloaded: u64 = 0;
    let mut last_percent: u8 = 0;
    let mut stream = response.bytes_stream();

    while let Some(chunk_res) = stream.next().await {
        let chunk = match chunk_res {
            Ok(bytes) => bytes,
            Err(err) => {
                drop(file);
                let _ = std::fs::remove_file(&target_path);
                return Err(format!("Update stream interrupted: {err}"));
            }
        };
        if let Err(err) = file.write_all(&chunk) {
            drop(file);
            let _ = std::fs::remove_file(&target_path);
            return Err(format!("Failed writing update installer: {err}"));
        }
        hasher.update(&chunk);
        downloaded += chunk.len() as u64;
        let percent = total
            .filter(|t| *t > 0)
            .map(|t| ((downloaded.saturating_mul(100)) / t).min(100) as u8)
            .unwrap_or(0);
        if percent > last_percent || downloaded == total.unwrap_or(0) {
            last_percent = percent;
            let _ = app.emit(
                "update-progress",
                UpdateProgressEvent {
                    version: version.clone(),
                    downloaded,
                    total,
                    percent,
                },
            );
        }
    }

    if let Err(err) = file.flush() {
        drop(file);
        let _ = std::fs::remove_file(&target_path);
        return Err(format!("Failed flushing update installer: {err}"));
    }
    drop(file);

    let actual_sha256 = format!("{:x}", hasher.finalize());
    let verified = match expected_sha256 {
        Some(expected) => {
            if actual_sha256 != expected {
                let _ = std::fs::remove_file(&target_path);
                return Err("Installer SHA-256 verification failed".to_string());
            }
            true
        }
        None => false,
    };

    let _ = app.emit(
        "update-progress",
        UpdateProgressEvent {
            version: version.clone(),
            downloaded,
            total: Some(downloaded),
            percent: 100,
        },
    );

    let mut guard = state
        .0
        .lock()
        .map_err(|_| "Updater state lock poisoned".to_string())?;
    *guard = Some(PendingUpdate {
        installer_path: target_path,
    });

    Ok(DownloadedUpdate { version, verified })
}

#[tauri::command]
fn install_github_update(
    app: tauri::AppHandle,
    state: tauri::State<'_, UpdaterState>,
) -> Result<(), String> {
    let installer_path = {
        let guard = state
            .0
            .lock()
            .map_err(|_| "Updater state lock poisoned".to_string())?;
        let Some(pending) = guard.as_ref() else {
            return Err("No downloaded update is ready to install".to_string());
        };
        if !pending.installer_path.exists() {
            return Err("Downloaded update installer no longer exists".to_string());
        }
        pending.installer_path.clone()
    };

    Command::new(&installer_path)
        .arg("/S")
        .spawn()
        .map_err(|err| format!("Failed to launch update installer: {err}"))?;

    app.exit(0);
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .manage(UpdaterState::default())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_window_state::Builder::default().build())
        .invoke_handler(tauri::generate_handler![
            get_app_version,
            check_github_update,
            download_github_update,
            install_github_update,
        ])
        // Keep external pages out of the privileged application WebView.
        // Explicit user-clicked links go through the scoped opener plugin.
        .setup(|app| {
            tauri::WebviewWindowBuilder::from_config(app, &app.config().app.windows[0])?
                .on_navigation(is_local_navigation)
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Unable to start the offline armor solver");
}

fn is_local_navigation(url: &tauri::Url) -> bool {
    let local = matches!(
        (url.scheme(), url.host_str()),
        ("tauri", Some("localhost")) | ("http" | "https", Some("tauri.localhost"))
    );
    local
        || (cfg!(debug_assertions)
            && url.scheme() == "http"
            && url.host_str() == Some("127.0.0.1")
            && url.port() == Some(5178))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn navigation_stays_inside_the_app() {
        assert!(is_local_navigation(
            &"http://tauri.localhost/".parse().unwrap()
        ));
        for url in [
            "https://example.com/",
            "https://tauri.localhost.evil.com/",
            "file:///C:/Windows/win.ini",
            "javascript:alert(1)",
        ] {
            assert!(!is_local_navigation(&url.parse().unwrap()));
        }
    }

    #[test]
    fn semver_comparison_detects_newer_github_release() {
        assert!(is_newer_version("3.1.4", "v3.1.5"));
        assert!(is_newer_version("v3.1.4", "3.2.0"));
        assert!(!is_newer_version("3.1.4", "v3.1.4"));
        assert!(!is_newer_version("3.1.4", "v3.1.3"));
        assert!(!is_newer_version("3.1.4", "v3.1.5-beta.1"));
        assert!(!is_newer_version("3.1.4", "not-a-version"));
    }

    #[test]
    fn download_url_allowlist_permits_only_github_https() {
        assert!(is_allowed_github_download_url(
            "https://github.com/MIGO-OvO/d2-armor-solver/releases/download/v3.1.4/d2-armor-solver-windows-x64-setup.exe"
        ));
        assert!(is_allowed_github_download_url(
            "https://objects.githubusercontent.com/github-production-release-asset-2e65be/example.exe"
        ));
        assert!(is_allowed_github_download_url(
            "https://release-assets.githubusercontent.com/github-production-release-asset/example.exe"
        ));
        assert!(!is_allowed_github_download_url(
            "http://github.com/MIGO-OvO/d2-armor-solver/releases/download/v3.1.4/a.exe"
        ));
        assert!(!is_allowed_github_download_url(
            "https://evil.example.com/a.exe"
        ));
        assert!(!is_allowed_github_download_url("file:///C:/setup.exe"));
    }

    #[test]
    fn checksum_parser_matches_target_installer() {
        let sums = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef  other.exe\n\
                    ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789  d2-armor-solver-windows-x64-setup.exe\n";
        assert_eq!(
            parse_sha256_for_asset(sums, INSTALLER_ASSET_NAME),
            Some("abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789".to_string())
        );
        assert_eq!(parse_sha256_for_asset(sums, "missing.exe"), None);
    }
}
