# Gallery

基于 **Vue 3.5.48（CDN）** 与 **WebP 渐进式缩略图** 构建的极简高清壁纸画廊，托管于 GitHub Pages。

- **在线预览**：<https://jinggege9527.github.io/gallery/>
- **原图直链**：保留 `./imgs/1.jpg` ~ `./imgs/32.jpg` 全部原始文件与路径。

## 设计与性能

- **视觉体系**：纯中性色阶（浅色 `#ffffff` / `#f5f5f7` / `#1d1d1f` / `#0071e3`，深色 `#000000` / `#161617` / `#f5f5f7` / `#2997ff`），默认跟随系统 `prefers-color-scheme`，支持右上角在 `自动 → 浅色 → 深色` 间切换。
- **字体排印**：Apple 设备直接使用原生 `SF Pro` + `PingFang SC`；其他平台异步非阻塞加载 `Inter` + `Noto Sans SC`。
- **加载优化**：首屏 `8K` 主视觉使用 `1600×900` 专用 WebP（`317 KB` 替代 `11.7 MB` 原图），其余缩略图共 `976 KB`（对比 `62.73 MB` 原图节省 **98%** 以上），灯箱先显示缓存图并用 `img.decode()` 后台解码原图。
