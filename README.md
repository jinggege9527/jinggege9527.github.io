# Gallery

基于 **Vue 3.5.48（CDN）**、**PhotoSwipe 5.4.4** 与 **WebP 渐进式缩略图** 构建的极简高清壁纸画廊，直接托管于 GitHub Pages 根域名。

- **主域名（Cloudflare Pages）**：<https://gallery.can-ary.com/>
- **备用地址（GitHub Pages）**：<https://jinggege9527.github.io/>
- **原图直链**：保留 `./imgs/1.jpg` ~ `./imgs/32.jpg` 全部原始文件与路径（根域名自带 `favicon.ico`）。

## 设计与性能

- **视觉体系**：对标 Apple 官网纯中性色阶（浅色 `#ffffff` / `#f5f5f7` / `#1d1d1f` / `#0071e3`，深色 `#000000` / `#161617` / `#f5f5f7` / `#2997ff`），默认跟随系统 `prefers-color-scheme`，支持右上角在 `自动 → 浅色 → 深色` 间切换。
- **看图引擎**：采用 **PhotoSwipe 5.4.4**（空闲时预加载 + 双 CDN 容灾），提供 60/120fps 双指中心点缩放、橡皮筋阻尼回弹、惯性拖拽、下拉关闭、缩略图无缝飞入展开动画，并定制 Apple 磨砂工具栏（`复制`、`原图`、`下载`、底部信息胶囊）。
- **加载与兼容**：首屏 `8K` 主视觉使用 `1600×900` 专用 WebP（`317 KB` 替代 `11.7 MB` 原图），其余缩略图共 `976 KB`（节省 **98%** 以上流量）；内置首屏页面骨架屏、单图 shimmer 扫光、双 CDN 容灾、WebP `@error` 回退、IE11/无 JS 静态兜底面板。
