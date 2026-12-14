# 一个动态的自我介绍

> 用逐步生成的 CSS 和 Markdown 展示个人介绍，内容与页面分离。

[预览](https://crazybber.github.io/dynamic-introduce)

## 技术栈

- Vue 3.5
- Vite 8
- Vue Router 4（Hash 模式）
- marked + DOMPurify（Markdown 安全渲染）
- PrismJS

## 本地开发

要求 Node.js `^20.19.0` 或 `>=22.12.0`。

```bash
npm install
npm run dev
```

默认访问地址：

- 逐字动画：<http://localhost:5173/#/>
- 快速载入：<http://localhost:5173/#/q>

## 更新内容

介绍正文位于 [`public/contents/introduce.md`](./public/contents/introduce.md)。修改后重新构建即可发布：

```bash
npm run build
```

构建会把 Markdown 复制到 `docs/contents/`。如果只想修改已经部署的线上文案，也可以直接编辑 `docs/contents/introduce.md` 并提交，不需要重新编译；下次构建时会用 `public/contents/` 中的版本覆盖它。

页面也支持系统级“减少动态效果”设置：开启后会自动跳过逐字动画，直接显示最终内容。

## 构建与部署

```bash
npm run build
npm run preview
```

`npm run build` 将静态站点输出到 `docs/`，GitHub Pages 继续使用 `docs` 目录发布即可。站点使用 Hash 路由，`#/q` 在 GitHub Pages 上可直接访问，不需要服务端回退配置。

![在 GitHub Pages 中使用 docs 目录](./assets/use-docs-for-gitpages.png)

## 目录结构

```text
public/contents/        Markdown 内容（构建时复制到 docs/contents）
src/Intro.vue           页面编排与逐字动画
src/components/         代码区、Markdown 区
src/utils/safeHtml.js   原生 Sanitizer / DOMPurify 安全渲染
src/router/             #/ 与 #/q 路由
docs/                   Vite 构建产物
assets/                 README 使用的截图
```
