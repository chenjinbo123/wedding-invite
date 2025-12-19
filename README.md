# 电子婚礼请柬（H5）

## 本地预览

- 直接双击打开 `index.html` 即可预览。
- 若浏览器限制“复制地址”等功能，建议用本地静态服务打开：
  - 有 Python：在当前目录运行 `python -m http.server 8080`，再访问 `http://localhost:8080`

## 修改内容

- 核心信息在 `script.js` 顶部的 `INVITE` 对象里（姓名、时间、地址、地图链接、邀请词）。
- 分享卡片缩略图：`assets/share.png`
- 图标：`assets/icon.png`

## 后续加照片/音乐（可选）

- 照片：可以新增一个“相册”区块并放入 `assets/photos/`（我也可以帮你加）。
- 音乐：放入 `assets/music.mp3`，再在页面加一个播放按钮即可。

