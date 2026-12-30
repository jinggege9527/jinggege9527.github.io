# 画廊

基于 **Vue 3.5.48（CDN）**、**PhotoSwipe 5.4.4** 与 **WebP 渐进式缩略图** 构建的极简高清壁纸画廊，直接托管于 GitHub Pages 根域名。

- **主域名（Cloudflare Pages）**：<https://gallery.can-ary.com/>
- **备用地址（GitHub Pages）**：<https://jinggege9527.github.io/>
- **原图直链**：保留 `./imgs/1.jpg` ~ `./imgs/32.jpg` 全部原始文件与路径（根域名自带 `favicon.ico`）。

## 设计与性能

- **视觉体系**：对标 Apple 官网纯中性色阶（浅色 `#ffffff` / `#f5f5f7` / `#1d1d1f` / `#0071e3`，深色 `#000000` / `#161617` / `#f5f5f7` / `#2997ff`），默认跟随系统 `prefers-color-scheme`，支持右上角在 `自动 → 浅色 → 深色` 间切换。
- **看图引擎**：采用 **PhotoSwipe 5.4.4**（空闲时预加载 + 双 CDN 容灾），提供 60/120fps 双指中心点缩放、橡皮筋阻尼回弹、惯性拖拽、下拉关闭、缩略图无缝飞入展开动画，并定制 Apple 磨砂工具栏（`复制`、`原图`、`下载`、底部信息胶囊）。
- **双频道与自动更新**：
  - **收藏**：保留 32 张精选本地原图（首屏 WebP 缩略图节省 **98%** 以上流量）。
  - **必应**：一次性导入 `2016–2026` 共 **3,953 张**中国区历史壁纸索引（按年分片存储在 `data/bing/*.json`，仅 ~1.5 MB 纯文本），并由 GitHub Actions（`.github/workflows/bing-daily.yml`）每日两次自动拉取微软官方接口去重增量同步。
- **加载与兼容**：首屏 1:1 骨架屏 + 105° 错峰扫光、双 CDN 容灾、WebP `@error` 回退；IE7–IE9 / 无 JS 等不兼容浏览器独立使用纯 CSS 2.1 + `table` 布局的升级引导页。
