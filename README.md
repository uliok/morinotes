# Mori Notes

momoily 的个人博客，基于 [Shirone](https://github.com/LyraVoid/Shirone) 主题（Astro 7 + Svelte 5 + Material 3 Expressive）搭建，通过 GitHub Pages 托管。

- 站点：<https://blog.morinotes.top>
- 主题文档：<https://docs.shirone.mysqil.com/>

## 本地开发

需要 Node.js >= 26.13.0 和 pnpm 11。

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # 构建到 dist/，并生成 Pagefind 搜索索引
```

## 写文章

在 `src/content/posts/` 下新建 Markdown 文件，也可以用脚手架：

```bash
pnpm new-post my-new-post
```

常用配置位置：

| 内容 | 文件 |
| --- | --- |
| 站点信息 | `src/config/siteConfig.ts` |
| 个人资料 | `src/config/profileConfig.ts` |
| 导航栏 | `src/config/navBarConfig.ts` |
| 侧边栏 | `src/config/sidebarConfig.ts` |
| 项目页数据 | `src/data/projects.ts` |
| 关于页 | `src/content/spec/about.md` |

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages（见 `.github/workflows/pages.yml`）。头像在构建前自动从 GitHub 头像同步（工作流里的 `Sync GitHub avatar` 步骤），每天也会定时重建一次。

自定义域名为 `blog.morinotes.top`，DNS 为 CNAME 记录，指向 `uliok.github.io`。

## 许可

主题基于 MIT 许可（见 `LICENSE`），博客内容版权归 momoily 所有。
