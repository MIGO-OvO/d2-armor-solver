import { useCallback, useEffect, useRef, useState } from "react";
import { invoke, isTauri } from "@tauri-apps/api/core";
import { listen, type UnlistenFn } from "@tauri-apps/api/event";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { openUrl } from "@tauri-apps/plugin-opener";
import { clickSolver, mountSolver } from "./solver-bridge";

const FALLBACK_VERSION = "3.1.8";

const translations = {
  "zh-chs": {
    title: "配装工作台",
    offline: "离线桌面版",
    navSectionMode: "模式",
    navSectionWorkspace: "工作区",
    navSectionTools: "工具",
    solve: "从零求解",
    upgrade: "优化现有配装",
    help: "使用说明",
    saved: "已保存方案",
    import: "导入 DIM CSV",
    parameters: "配装参数",
    results: "查看结果",
    privacy: "数据仅保存在本机",
    freeBadge: "开源免费",
    authorPrefix: "优化版",
    bilibili: "B站",
    feedbackGroup: "反馈群 1104108070",
    originalAuthor: "原版作者",
    shortcut: "Ctrl + Enter 开始求解",
    loading: "正在加载本地求解器…",
    error: "加载失败，请重启应用。",
    linkError: "无法打开链接，请检查默认浏览器设置。",
    checkUpdate: "检查更新",
    checkingUpdate: "正在检查更新…",
    upToDate: "已是最新",
    downloadingUpdate: "后台更新",
    readyUpdate: "重启并更新",
    retryUpdate: "发现新版本",
    releaseNotes: "查看更新说明",
    updateError: "检查更新失败",
    winMin: "最小化",
    winMax: "最大化",
    winRestore: "还原窗口",
    winClose: "关闭",
  },
  "zh-cht": {
    title: "配裝工作台",
    offline: "離線桌面版",
    navSectionMode: "模式",
    navSectionWorkspace: "工作區",
    navSectionTools: "工具",
    solve: "從零求解",
    upgrade: "最佳化現有配裝",
    help: "使用說明",
    saved: "已儲存方案",
    import: "匯入 DIM CSV",
    parameters: "配裝參數",
    results: "查看結果",
    privacy: "資料僅儲存在本機",
    freeBadge: "開源免費",
    authorPrefix: "優化版",
    bilibili: "Bilibili",
    feedbackGroup: "回饋群 1104108070",
    originalAuthor: "原版作者",
    shortcut: "Ctrl + Enter 開始求解",
    loading: "正在載入本機求解器…",
    error: "載入失敗，請重新啟動應用程式。",
    linkError: "無法開啟連結，請檢查預設瀏覽器設定。",
    checkUpdate: "檢查更新",
    checkingUpdate: "正在檢查更新…",
    upToDate: "已是最新",
    downloadingUpdate: "背景更新",
    readyUpdate: "重新啟動並更新",
    retryUpdate: "發現新版本",
    releaseNotes: "查看更新說明",
    updateError: "檢查更新失敗",
    winMin: "最小化",
    winMax: "最大化",
    winRestore: "還原視窗",
    winClose: "關閉",
  },
  en: {
    title: "Loadout workbench",
    offline: "Offline desktop",
    navSectionMode: "Mode",
    navSectionWorkspace: "Workspace",
    navSectionTools: "Tools",
    solve: "Build from scratch",
    upgrade: "Optimize loadout",
    help: "Help",
    saved: "Saved loadouts",
    import: "Import DIM CSV",
    parameters: "Parameters",
    results: "View results",
    privacy: "Local only",
    freeBadge: "Free & Open",
    authorPrefix: "By",
    bilibili: "Bilibili",
    feedbackGroup: "QQ 1104108070",
    originalAuthor: "Original",
    shortcut: "Ctrl + Enter to search",
    loading: "Loading local solver…",
    error: "Could not load the solver. Restart the app.",
    linkError: "Could not open the link. Check your default browser settings.",
    checkUpdate: "Check updates",
    checkingUpdate: "Checking updates…",
    upToDate: "Up to date",
    downloadingUpdate: "Updating",
    readyUpdate: "Restart & update",
    retryUpdate: "New version",
    releaseNotes: "Release notes",
    updateError: "Update check failed",
    winMin: "Minimize",
    winMax: "Maximize",
    winRestore: "Restore",
    winClose: "Close",
  },
};

type Language = keyof typeof translations;

interface UpdateCheckResult {
  currentVersion: string;
  latestVersion: string;
  updateAvailable: boolean;
  releaseUrl: string;
  releaseNotes: string;
  downloadUrl: string | null;
  checksumsUrl: string | null;
  assetSize: number | null;
}

interface UpdateProgressEvent {
  version: string;
  downloaded: number;
  total: number | null;
  percent: number;
}

type UpdateState =
  | { phase: "idle" }
  | { phase: "checking" }
  | { phase: "upToDate" }
  | { phase: "downloading"; version: string; percent: number; releaseUrl: string }
  | { phase: "ready"; version: string; releaseUrl: string; verified: boolean }
  | { phase: "available"; info: UpdateCheckResult }
  | { phase: "error" };

function NavIcon({ path, secondaryPath }: { path: string; secondaryPath?: string }) {
  return (
    <svg className="desktop-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={path} />
      {secondaryPath ? <path d={secondaryPath} /> : null}
    </svg>
  );
}

export function DesktopApp() {
  const host = useRef<HTMLDivElement>(null);
  const languageHost = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const updaterBusy = useRef(false);
  const [language, setLanguage] = useState<Language>("zh-chs");
  const [mode, setMode] = useState("solve");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<"error" | "linkError" | null>(null);
  const [appVersion, setAppVersion] = useState(FALLBACK_VERSION);
  const [isMaximized, setIsMaximized] = useState(false);
  const [updateState, setUpdateState] = useState<UpdateState>({ phase: "idle" });
  const t = translations[language];
  const tauriEnv = isTauri();

  const runUpdateDownload = useCallback(async (info: UpdateCheckResult) => {
    if (!info.downloadUrl) return;
    setUpdateState({
      phase: "downloading",
      version: info.latestVersion,
      percent: 0,
      releaseUrl: info.releaseUrl,
    });
    const result = await invoke<{ version: string; verified: boolean }>("download_github_update", {
      version: info.latestVersion,
      downloadUrl: info.downloadUrl,
      checksumsUrl: info.checksumsUrl,
    });
    setUpdateState({
      phase: "ready",
      version: result.version,
      releaseUrl: info.releaseUrl,
      verified: result.verified,
    });
  }, []);

  const checkForUpdates = useCallback(async (manual: boolean) => {
    if (!isTauri() || updaterBusy.current) return;
    updaterBusy.current = true;
    if (manual) setUpdateState({ phase: "checking" });
    try {
      const info = await invoke<UpdateCheckResult>("check_github_update");
      if (info.updateAvailable && info.downloadUrl) {
        try {
          await runUpdateDownload(info);
        } catch (err) {
          console.warn("Background update download failed", err);
          setUpdateState({ phase: "available", info });
        }
      } else {
        setUpdateState(manual ? { phase: "upToDate" } : { phase: "idle" });
      }
    } catch (err) {
      console.warn("GitHub release check skipped or failed", err);
      setUpdateState(manual ? { phase: "error" } : { phase: "idle" });
    } finally {
      updaterBusy.current = false;
    }
  }, [runUpdateDownload]);

  const handleInstallUpdate = useCallback(async () => {
    if (!isTauri()) return;
    try {
      await invoke("install_github_update");
    } catch (err) {
      console.error("Failed to launch downloaded update", err);
      setUpdateState({ phase: "error" });
    }
  }, []);

  const handleMinimize = useCallback(() => {
    if (isTauri()) void getCurrentWindow().minimize();
  }, []);

  const handleToggleMaximize = useCallback(() => {
    if (!isTauri()) return;
    const win = getCurrentWindow();
    void win.toggleMaximize().then(() => win.isMaximized()).then(setIsMaximized).catch(() => {});
  }, []);

  const handleClose = useCallback(() => {
    if (isTauri()) void getCurrentWindow().close();
  }, []);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    let observer: MutationObserver | undefined;
    let disposed = false;
    const sync = () => {
      const value = (document.getElementById("pageLanguage") as HTMLSelectElement)?.value;
      setLanguage(value in translations ? value as Language : "zh-chs");
      setMode(document.body.classList.contains("is-upgrade-mode") ? "upgrade" : "solve");
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === "Enter" && !event.repeat) {
        event.preventDefault();
        clickSolver(document.body.classList.contains("is-upgrade-mode") ? "btnUpgradeAnalyze" : "btnSolve");
      }
    };
    const onLink = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (anchor?.getAttribute("href")?.startsWith("../guide/")) {
        event.preventDefault();
        location.assign(new URL(`./guide/index.html${anchor.hash}`, location.href).href);
        return;
      }
      if (!anchor || !isTauri() || !/^https?:/.test(anchor.href)) return;
      event.preventDefault();
      // The Rust capability independently restricts allowed HTTPS destinations.
      void openUrl(anchor.href).catch(() => setError("linkError"));
    };
    void mountSolver(host.current!, languageHost.current!).then(() => {
      if (disposed) return;
      sync();
      setReady(true);
      observer = new MutationObserver(sync);
      observer.observe(host.current!, { subtree: true, attributes: true, attributeFilter: ["class", "hidden", "aria-pressed"] });
      document.addEventListener("change", sync);
      document.addEventListener("keydown", onKey);
      document.addEventListener("click", onLink);
    }).catch(cause => { console.error(cause); setError("error"); });
    return () => {
      disposed = true;
      observer?.disconnect();
      document.removeEventListener("change", sync);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onLink);
    };
  }, []);

  useEffect(() => {
    if (!isTauri()) return;
    let active = true;
    let unlistenProgress: UnlistenFn | undefined;
    let unlistenResize: UnlistenFn | undefined;
    const win = getCurrentWindow();

    void invoke<string>("get_app_version").then(ver => {
      if (active && ver) setAppVersion(ver);
    }).catch(() => {});

    void win.isMaximized().then(max => {
      if (active) setIsMaximized(max);
    }).catch(() => {});

    void win.onResized(() => {
      void win.isMaximized().then(max => {
        if (active) setIsMaximized(max);
      }).catch(() => {});
    }).then(fn => { unlistenResize = fn; }).catch(() => {});

    void listen<UpdateProgressEvent>("update-progress", event => {
      if (!active) return;
      const payload = event.payload;
      setUpdateState(prev =>
        prev.phase === "downloading"
          ? { ...prev, version: payload.version, percent: payload.percent }
          : prev
      );
    }).then(fn => { unlistenProgress = fn; }).catch(() => {});

    const timer = window.setTimeout(() => {
      if (active) void checkForUpdates(false);
    }, 2000);

    return () => {
      active = false;
      window.clearTimeout(timer);
      unlistenProgress?.();
      unlistenResize?.();
    };
  }, [checkForUpdates]);

  function jump(selector: string) {
    const element = host.current?.querySelector<HTMLElement>(selector);
    element?.scrollIntoView({ block: "start" });
    element?.focus({ preventScroll: true });
  }

  return (
    <div className="desktop-app">
      <header className="desktop-titlebar">
        <div
          className="desktop-titlebar-drag"
          data-tauri-drag-region=""
          onDoubleClick={handleToggleMaximize}
        >
          <span className="desktop-mark" aria-hidden="true">
            <svg className="brand-prism-svg" viewBox="0 0 256 256" aria-hidden="true" focusable="false">
              <path fill="#F0EDE6" d="M138 24L232 118H180L138 76ZM232 138L138 232V180L180 138ZM118 232L24 138H76L118 180ZM24 118L118 24V76L76 118Z" />
              <path fill="#F4B53D" d="M128 94L162 128L128 162L94 128Z" />
            </svg>
          </span>
          <strong className="desktop-title-text">{t.title}</strong>
          <span className="desktop-offline">{t.offline}</span>
        </div>

        <div className="desktop-titlebar-actions">
          {tauriEnv && (
            <div className="desktop-updater" aria-live="polite">
              {updateState.phase === "ready" && (
                <>
                  <button
                    type="button"
                    className="desktop-update-btn is-ready"
                    onClick={handleInstallUpdate}
                  >
                    <NavIcon path="M12 4v10M7.5 10.5 12 15l4.5-4.5" secondaryPath="M4 19h16" />
                    <span>{t.readyUpdate} v{updateState.version}</span>
                  </button>
                  <button
                    type="button"
                    className="desktop-update-link"
                    title={t.releaseNotes}
                    aria-label={t.releaseNotes}
                    onClick={() => void openUrl(updateState.releaseUrl)}
                  >
                    <NavIcon path="M14 4h6v6M20 4l-9 9" secondaryPath="M17 13v6H5V7h6" />
                  </button>
                </>
              )}
              {updateState.phase === "downloading" && (
                <div className="desktop-update-pill is-downloading">
                  <span>{t.downloadingUpdate} v{updateState.version} · {updateState.percent}%</span>
                  <div className="desktop-update-bar" aria-hidden="true">
                    <div style={{ width: `${updateState.percent}%` }} />
                  </div>
                </div>
              )}
              {updateState.phase === "available" && (
                <button
                  type="button"
                  className="desktop-update-btn is-available"
                  onClick={() => void runUpdateDownload(updateState.info)}
                >
                  <span>{t.retryUpdate} v{updateState.info.latestVersion}</span>
                </button>
              )}
              {updateState.phase === "checking" && (
                <span className="desktop-update-pill">{t.checkingUpdate}</span>
              )}
              {updateState.phase === "upToDate" && (
                <button
                  type="button"
                  className="desktop-update-btn is-idle"
                  onClick={() => void checkForUpdates(true)}
                >
                  <NavIcon path="M5 12.5 9.5 17 19 7" />
                  <span>{t.upToDate} v{appVersion}</span>
                </button>
              )}
              {updateState.phase === "error" && (
                <button
                  type="button"
                  className="desktop-update-btn is-error"
                  onClick={() => void checkForUpdates(true)}
                >
                  <span>{t.updateError}</span>
                </button>
              )}
              {updateState.phase === "idle" && (
                <button
                  type="button"
                  className="desktop-update-btn is-idle"
                  title={t.checkUpdate}
                  onClick={() => void checkForUpdates(true)}
                >
                  <NavIcon path="M20 12a8 8 0 1 1-2.5-5.8" secondaryPath="M20 3.5v4.5h-4.5" />
                  <span>{t.checkUpdate}</span>
                </button>
              )}
            </div>
          )}

          {!tauriEnv && <span className="desktop-privacy">{t.privacy}</span>}

          <div className="desktop-win-controls">
            <button
              type="button"
              className="desktop-win-btn"
              onClick={handleMinimize}
              title={t.winMin}
              aria-label={t.winMin}
            >
              <svg className="desktop-win-ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M3 8.5h10" />
              </svg>
            </button>
            <button
              type="button"
              className="desktop-win-btn"
              onClick={handleToggleMaximize}
              title={isMaximized ? t.winRestore : t.winMax}
              aria-label={isMaximized ? t.winRestore : t.winMax}
            >
              <svg className="desktop-win-ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                {isMaximized ? (
                  <>
                    <path d="M5 3.5h7.5V11" />
                    <rect x="3" y="5.5" width="7" height="7" />
                  </>
                ) : (
                  <rect x="3" y="3" width="10" height="10" />
                )}
              </svg>
            </button>
            <button
              type="button"
              className="desktop-win-btn is-close"
              onClick={handleClose}
              title={t.winClose}
              aria-label={t.winClose}
            >
              <svg className="desktop-win-ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="desktop-body">
        <nav className="desktop-nav" aria-label={t.title}>
          <span className="desktop-nav-group-label">{t.navSectionMode}</span>
          <button disabled={!ready} aria-pressed={mode === "solve"} onClick={() => clickSolver("modeSolveButton")}>
            <NavIcon path="M13.5 2.5 5 13h5l-1 8.5L18 11h-5.5Z" />
            <span>{t.solve}</span>
          </button>
          <button disabled={!ready} aria-pressed={mode === "upgrade"} onClick={() => clickSolver("modeUpgradeButton")}>
            <NavIcon path="M4 7h16M8 4v6M4 17h16M16 14v6M4 12h16M12 9v6" />
            <span>{t.upgrade}</span>
          </button>
          <div className="desktop-nav-divider" />
          <span className="desktop-nav-group-label">{t.navSectionWorkspace}</span>
          <button disabled={!ready} onClick={() => jump(".desktop-inputs")}>
            <NavIcon path="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" secondaryPath="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
            <span>{t.parameters}</span>
          </button>
          <button disabled={!ready} onClick={() => jump(".desktop-output")}>
            <NavIcon path="M4 19h16M6 15V9M12 15V5M18 15v-3" />
            <span>{t.results}</span>
          </button>
          <button disabled={!ready} onClick={() => clickSolver("dimCsvFile")}>
            <NavIcon path="M12 15V4M7.5 8.5 12 4l4.5 4.5" secondaryPath="M4 15v5h16v-5" />
            <span>{t.import}</span>
          </button>
          <button disabled={!ready} onClick={() => clickSolver("openSavedBuilds")}>
            <NavIcon path="M3 6.5h6.5l1.8 2.3H21V20H3Z" />
            <span>{t.saved}</span>
          </button>
          <div className="desktop-nav-divider" />
          <span className="desktop-nav-group-label">{t.navSectionTools}</span>
          <button disabled={!ready} onClick={() => clickSolver("userGuideLink")}>
            <NavIcon path="M12 10.5v6M12 7.5h.01" secondaryPath="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />
            <span>{t.help}</span>
          </button>
          <div ref={languageHost} className="desktop-language" />
        </nav>

        <div className="desktop-workspace">
          {!ready && <p className="desktop-startup" role="status">{error ? t.error : t.loading}</p>}
          {error && ready && (
            <p role="alert" className="desktop-error">
              {t[error]} <button onClick={() => setError(null)} aria-label="Close">×</button>
            </p>
          )}
          <div ref={host} className="desktop-solver" />
        </div>
      </div>

      <footer className="desktop-status">
        <div className="desktop-status-left">
          <span className="desktop-status-ver">v{appVersion}</span>
          <span className="desktop-status-dot" aria-hidden="true">·</span>
          <span>{t.privacy}</span>
          <span className="desktop-status-hide-sm desktop-status-dot" aria-hidden="true">·</span>
          <span className="desktop-status-hide-sm">{t.freeBadge}</span>
        </div>
        <div className="desktop-status-credits">
          <span>{t.authorPrefix} <strong>MIGO-OvO</strong></span>
          <span className="desktop-status-dot" aria-hidden="true">·</span>
          <a href="https://github.com/MIGO-OvO/d2-armor-solver" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span className="desktop-status-dot" aria-hidden="true">·</span>
          <a href="https://space.bilibili.com/23930138?spm_id_from=333.1007.0.0" target="_blank" rel="noopener noreferrer">{t.bilibili}</a>
          <span className="desktop-status-hide-md desktop-status-dot" aria-hidden="true">·</span>
          <span className="desktop-status-hide-md">{t.feedbackGroup}</span>
          <span className="desktop-status-hide-md desktop-status-sep" aria-hidden="true">|</span>
          <a className="desktop-status-hide-md" href="https://space.bilibili.com/57597346" target="_blank" rel="noopener noreferrer">{t.originalAuthor}</a>
        </div>
        <div className="desktop-status-right">
          <span>{t.shortcut}</span>
        </div>
      </footer>
    </div>
  );
}
