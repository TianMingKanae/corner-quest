# 四隅探險配樂與音效

四曲皆為原創合成配樂，使用 44.1 kHz 立體聲。沒有外部音樂取樣。樂器由諧波、變調振盪器及濾波雜訊合成，將延音、延遲和混響繞回曲首形成循環。

| 情境 | 曲名 | 檔案 | 節拍 |
| --- | --- | --- | --- |
| 首頁 | 潮汐來信 | cq-tide.mp3 | 78 BPM · 6/8 |
| 平面 | 追風列車 | cq-sail.mp3 | 114 BPM · 4/4 |
| 立體 | 鏡海星軌 | cq-orbit.mp3 | 91 BPM · 6/8 |
| 霧區後期 | 燼色終章 | cq-ember.mp3 | 138 BPM · 4/4 |

在聲音設定中選「隨場景切換」播放新配樂，「經典配樂」使用原有即時合成版，也能鎖定單曲。對局結束時保留原有的結果提示。無法載入 MP3 時會退回合成音色。

## 重建

使用 Python 3、NumPy、SciPy 和 imageio-ffmpeg，從專案根目錄執行。

```powershell
python audio/score.py
python audio/effects.py
python audio/export.py
```

前兩個指令更新 docs 的五個 MP3。第三個指令會檢查解碼時長、峰值與壓縮檔內容，並在 out 建立 Corner-Quest-Sampler.mp3 及 Corner-Quest-Audio.zip。音效包含 30 個獨立 WAV。遊戲只下載一個音效檔，各段間距為 1.25 秒。修改順序時須同步更改 effects.py 的 names 和 docs/sound.js 的 sprite。

在已安裝 playwright-core 和相應瀏覽器的環境執行 `node tests/audio.browser.cjs` 及 `node tests/audio.browser.cjs firefox` 來檢查解碼、切歌、音量與載入失敗的處理。

## 角色立繪與日語語音

點立繪重播登場台詞，在造型衣櫥按「日語試聽」依序試聽該角色的台詞。角色語音音量跟隨音效，總靜音也會關閉試聽。遊戲有 22 組合成聲線，分別混合兩種說話者的聲音向量並調整語速與音域。每位角色的 14 句日語台詞都配有五種語言字幕。對局時只解碼所需的角色音檔，最多保留兩份解碼結果。

### 重新產生素材

在專案根目錄執行 `npm install --prefix out/runtime onnxruntime-node@1.20.1 sharp@0.35.6 esbuild@0.28.2`。建置用權重放在 `out/runtime`，不用隨遊戲發行。

- 語音使用 [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) 的 config.json、[Kokoro ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) 的 onnx/model_quantized.onnx 及 voices 目錄中 audio/voice.cjs 列出的 .bin 檔。檔案都直接放在 out/runtime。使用 Python 3.12 與 misaki[ja]==0.7.4、unidic-lite、FFmpeg，可用 CQ_PYTHON 和 FFMPEG 指定路徑。執行 `node audio/voice.cjs` 更新 docs/cq-voice-*.mp3 及 docs/voice-cues.js。單獨更新布琳娜可用 `node audio/voice.cjs --actor=brinna`。合成快取依台詞發音與聲線設定保存，更換權重時應先移出 out/runtime/voice-cache。
- 輪廓使用 [anime-seg](https://huggingface.co/skytnt/anime-seg) 的 1024 像素 ONNX 模型，命名為 geometry.onnx。執行 `node scripts/portrait-clips.cjs` 更新 docs/portrait-clips.js。更換原畫後也需要校準 docs/portrait-stage.js 的座標。

### 動作與驗證

執行 `node scripts/portrait-motion.cjs` 匯出待機、受擊、振奮、低頭四段 Cubism Motion3 動作。遊戲中的 docs/portrait-motion.js 讀取這四份檔案的受限貝茲曲線，驅動 WebGL 立繪網格。眉眼與嘴型由 Canvas 疊加。無 WebGL 2 時保留 Canvas 立繪與表情，減少動態效果時顯示靜態立繪。未包含 .moc3 模型、Cubism Core 或第三方角色。

將 [Live2D Cubism Web Framework](https://github.com/Live2D/CubismWebFramework) 原始碼置於 out/CubismWebFramework。測試使用 d4da0aa07e47d2c1e4f5fa7ea6047861ea5e5d0b。執行 `node scripts/verify-cubism.cjs` 以官方 CubismMotion 檢查格式並比對每段 120 個時刻的參數值。這項測試只檢驗動作讀取與計算。執行 `node --test tests/voice.test.cjs` 檢查內容完整性。安裝 playwright-core 後，執行 `node tests/companion.browser.cjs` 及 `node tests/battle-feedback.browser.cjs` 檢查實際音檔、立繪、觀戰與通知位置，兩項測試都可在指令尾端加上 firefox。
