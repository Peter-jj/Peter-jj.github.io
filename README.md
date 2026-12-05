# 蒋骏 · 学术主页

网站有简介、学术论文和学术服务三个独立页面，均提供中英文版本。

## 本地审核

将审核版的 `Jun-Jiang.html`、`publications.html` 和 `service.html` 放在同一目录，双击任意一个即可用浏览器离线查看。可以通过顶部导航往返，论文页支持按期刊、会议及 arXiv 筛选。

## 本地编辑

使用 Node.js 22.12 或更高版本，在项目根目录运行 `npm ci` 和 `npm run dev`。

- `index.html`、`publications.html` 与 `service.html` 是三个页面入口。
- `src/content.js` 保存简介、论文、审稿记录、中英文文案与学术链接。
- `src/App.vue` 控制页面布局、导航与论文筛选。
- `src/styles.css` 保存字体、配色和响应式规则。

论文被引次数来自 2026 年 12 月 5 日核对的 OpenAlex 记录，数值和来源保存在论文的 `citation` 字段。

运行 `npm run build` 可生成用于静态服务器的 `dist/`。运行 `npm run review` 会额外生成可双击打开的 `dist/review/` 中的三个 HTML 文件。
