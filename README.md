# Corner Quest 四隅探險 1.0.0

2 到 8 位冒險者在覆蓋的棋盤上翻牌、拾取武器並爭奪安全區。支援立體地圖、組隊、聊天室與觀戰。多人開局分別抽籤決定出生位置及每輪行動順序。

[直接遊玩](https://tianmingkanae.github.io/corner-quest/) · [下載 1.0.0](https://github.com/TianMingKanae/corner-quest/releases/tag/v1.0.0)

| 平台 | 安裝及遊玩 |
| --- | --- |
| Windows | 開啟 CornerQuest-Windows.exe，以 Edge 或 Chrome 獨立視窗執行。 |
| Android 8 以上 | 下載 CornerQuest-Android.apk 並安裝，使用系統 Android WebView。 |
| iPhone、iPad | 在 Safari 開啟遊戲，點分享 → 加入主畫面。也可從 Release 下載 CornerQuest-iOS.mobileconfig，在設定中安裝遊戲的 Web Clip。 |

第一次開啟及連線對戰需要網路。建立線上房間後，將邀請網址或房間碼交給朋友。各平台共用房間與帳戶服務。

## 挑戰強化學習電腦

在「本機遊玩」選擇「電腦策略 → 強化學習 RL」。線上房主也能在等待室選擇策略，再按「加入電腦」。每次加入都能個別選擇策略。棋盤上方的頭像依接下來的行動順序排列，點選即可定位玩家並查看裝備。

模型使用 REINFORCE 策略梯度和 Adam 更新，在遊戲引擎裡與經典電腦對戰 12,000 局，共採樣 224,533 次決策。模型根據 30 項特徵評估行動，包括傷害、移動風險、已翻開的補給和霧區。訓練獎勵包含勝負、傷害、擊倒和生存狀態變化。實際遊玩使用固定權重，平分時隨機選擇。

測試使用訓練以外的 120 個地圖種子，包含長方形、五至八邊形與立體地圖。每張地圖輪流讓一個測試對手坐遍每個座位，其餘都是經典電腦。使用預設地圖大小、個人戰和完整對局。未訓練的對照組採用同一組候選行動，所有權重為零。

| 人數 | RL 勝／平／負 | RL 勝率 | 未訓練勝率 |
|---|---|---|---|
| 2 | 180／0／60 | 75.0% | 4.6% |
| 4 | 259／1／220 | 54.0% | 3.8% |
| 8 | 329／1／630 | 34.3% | 0.8% |

在專案根目錄執行 `node rl/train.cjs` 重訓並寫入 [模型權重](docs/rl-model.js)，再執行 `node rl/train.cjs evaluate` 重建 [評估結果](rl/evaluation.json)。[行動評分程式](docs/policy.js) 由訓練、網頁與房間伺服器共用。

## 本機執行

使用 Node.js 22 以上，在專案根目錄執行 `node server/server.cjs` 並開啟 http://127.0.0.1:4173 。執行 `node --test` 可驗證遊戲、帳戶及房間規則。

GitHub Pages 從 main 分支的 docs 目錄提供遊戲。正式版連線設定在 docs/online-api.js。本機伺服器另外保存開發用的房間與帳戶。

## 打包 App

Windows 使用 PowerShell 7、.NET Framework C# 編譯器、JDK 17 以上與 Android SDK Build Tools 36。設定 JAVA_HOME 和 CQ_SIGN_PASSWORD，再執行 apps/build.ps1 並傳入 PlatformJar、BuildTools、KeyStore 三個路徑。簽章別名為 cornerquest。安裝檔產生在 out 目錄。iOS 主畫面版使用 docs 中的 Web App Manifest，Web Clip 描述檔位於 apps/ios。

製作者：陳昱翰
