# Alice Wang · 个人作品展示（静态 HTML 版）

这是一个纯 HTML + CSS + JavaScript 的静态网站，**不需要安装任何东西，也不需要构建步骤**。

## 怎么打开

**方法一（最简单）**：直接双击 `index.html`，它会在浏览器里打开。

**方法二（本地服务器）**：在本文件夹里运行

```bash
python3 -m http.server 8000
```

然后在浏览器打开 <http://localhost:8000>。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面内容和结构：顶部导航 + 首页 / 文学 / 艺术 / 科学 四个栏目 |
| `css/style.css` | 样式：颜色、字体、排版、手机适配。主色在文件开头 `:root` 里 |
| `js/main.js` | 交互：切换栏目、点击图片放大 |
| `assets/literature/` | 文学漫画：封面、第 1 页（Alice）、第 2 页（Jayden）、第 3 页（Hannah） |
| `assets/art/` | 艺术作品 01–10 |
| `assets/science/` | 科学栏候选：FLEX-AIR 智能背包 |

## 网站结构

- **顶部导航**：首页 | 文学 | 艺术 | 科学。点名字「Alice Wang」回到首页。
- **首页**：自我介绍、关于我、经历、奖项（都是**占位**，等 Alice 写好后替换），以及三个领域入口。
- **文学**：合作漫画 *The Hobbit Graphic Novel: Deciphering the Moon Letters*，包含封面、中英文介绍、创作分工、按阅读顺序排列的页面，以及三条能力。
- **艺术**：10 件艺术作品的画廊（瀑布流排版），点击可放大。
- **科学**：FLEX-AIR 智能背包，标为「科学栏候选」，其余待补充。

## 怎么修改内容

- **替换占位文字**：在 `index.html` 里搜索「【占位】」，把这些文字换成真实内容即可。
- **加新作品**：复制一个现有的 `<figure class="gallery-item">…</figure>`，改掉图片路径和标题。
- **加新栏目**：在 `<nav class="tabs">` 里加一个 `<a class="tab" href="#xxx" data-tab="xxx">新栏目</a>`，再复制一个 `<section class="page" data-page="xxx">`，并在 `js/main.js` 的 `PAGES` 数组里加上 `"xxx"`。
