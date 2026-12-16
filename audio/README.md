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
