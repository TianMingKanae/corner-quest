# Corner Quest 四隅探險 1.0.0

2 到 8 位冒險者在覆蓋的棋盤上翻牌、拾取武器並爭奪安全區。支援立體地圖、組隊、聊天室與觀戰。多人開局分別抽籤決定出生位置及每輪行動順序。

[直接遊玩](https://tianmingkanae.github.io/corner-quest/) · [下載 1.0.0](https://github.com/TianMingKanae/corner-quest/releases/tag/v1.0.0)

| 平台 | 安裝及遊玩 |
| --- | --- |
| Windows | 開啟 CornerQuest-Windows.exe，以 Edge 或 Chrome 獨立視窗執行。 |
| Android 8 以上 | 下載 CornerQuest-Android.apk 並安裝，使用系統 Android WebView。 |
| iPhone、iPad | 在 Safari 開啟遊戲，點分享 → 加入主畫面。也可從 Release 下載 CornerQuest-iOS.mobileconfig，在設定中安裝遊戲的 Web Clip。 |

第一次開啟及連線對戰需要網路。建立線上房間後，將邀請網址或房間碼交給朋友。各平台共用房間與帳戶服務。

## 本機執行

使用 Node.js 22 以上，在專案根目錄執行 `node server/server.cjs` 並開啟 http://127.0.0.1:4173 。執行 `node --test` 可驗證遊戲、帳戶及房間規則。

GitHub Pages 從 main 分支的 docs 目錄提供遊戲。正式版連線設定在 docs/online-api.js。本機伺服器另外保存開發用的房間與帳戶。

## 打包 App

Windows 使用 PowerShell 7、.NET Framework C# 編譯器、JDK 17 以上與 Android SDK Build Tools 36。設定 JAVA_HOME 和 CQ_SIGN_PASSWORD，再執行 apps/build.ps1 並傳入 PlatformJar、BuildTools、KeyStore 三個路徑。簽章別名為 cornerquest。安裝檔產生在 out 目錄。iOS 主畫面版使用 docs 中的 Web App Manifest，Web Clip 描述檔位於 apps/ios。

製作者：陳昱翰
