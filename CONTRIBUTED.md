# LexiePhotograph 维护指南

## 改什么、到哪里改

| 要修改的内容 | 文件或目录 |
| --- | --- |
| 站点名称 | `hugo.toml` 的 `title` |
| 姓名、简介、handle、GitHub、邮箱 | `hugo.toml` 的 `[params]`，联系方式留空时隐藏 |
| 首页姓名后的短句 | `data/profile.yaml` 的 `home.tagline` |
| About 自我介绍、项目与经历 | `data/profile.yaml` 的 `about` |
| About 页面标题 | `content/about.md` 的 frontmatter |
| Writing 文章 | `content/posts/<slug>/index.md` |
| 首页相册照片 | 使用 `scripts/import-photos.py` 导入 `assets/photos/`；说明写在 `data/photos.yaml` |
| 站点共用图片 | `images/`，例如 `images/covers/default.jpg` 默认分享图 |

个人资料写入上述配置或数据文件，未知内容可保留 `XXXX` 或留空。页面模板读取这些字段，`content/about.md` 只保留页面的 frontmatter。

## 目录结构

```text
CONTRIBUTED.md
AGENTS.md
hugo.toml
data/
└── profile.yaml
assets/
└── photos/                     # 首页相册照片，由导入脚本处理后存放
templates/
└── article/
    └── index.md                # 新文章的复制模板
content/
├── about.md
└── posts/
    ├── _index.md               # Writing 栏目
    ├── markdown-example/
    │   └── index.md            # 现有公开示例
    └── <article-slug>/
        ├── index.md            # 文章正文和 frontmatter
        ├── cover.jpg           # 可选封面
        └── river.jpg           # 可选正文图片
images/
└── covers/
    └── default.jpg             # 站点默认分享图
```

一篇文章用一个目录，`index.md` 和所用的封面、正文图片一起维护。`_index.md` 管理 Writing 栏目。`templates/` 未挂载到 Hugo，复制后的文章从 `content/posts/` 进入构建。`public/` 和 `resources/` 是生成产物或缓存，请回到源文件编辑。

图片按用途分开放：

- **首页相册**从 `assets/photos/` 读取，不从 `images/` 读取。新增照片时，将仓库外的原片通过 `python3 scripts/import-photos.py <目录或文件…>` 导入；脚本处理后写入 `assets/photos/`。照片顺序由文件名决定，说明可写在 `data/photos.yaml`。
- **文章封面和正文图**放在各自的 `content/posts/<slug>/` 文章目录内，与 `index.md` 一起维护；新文章优先使用这种方式。
- **站点级或多处共用图片**放在 `images/`，Hugo 将其发布到 `/images/`。例如 `images/covers/default.jpg` 是默认分享图；首页相册不从这里读取照片。

## 新建文章

1. 选一个未使用的英文小写名称，例如 `river-walk`，用连字符分隔单词。先检查目标目录和文章 slug 是否已被占用，遇到冲突请选择新名称。
2. 在仓库根目录运行 `cp -R templates/article content/posts/river-walk`。无图文章只需要目录中的 `index.md`。
3. 编辑 `index.md` 顶部的 frontmatter，填写 `title`、`date`、`slug`，保留 `draft: true` 开始写作。把模板日期换为文章日期。

```yaml
---
title: 河边散步
date: 2025-05-18
slug: river-walk
draft: true
description: ""
tags: [散步, 摄影]
categories: [随笔]
# 放入真实封面文件后启用：
# cover: cover.jpg
---
```

`title`、`date`、`slug`、`draft` 为约定必填字段。日期使用 `YYYY-MM-DD`，需要精确到时间时可写 `2025-05-18T20:00:00+08:00`。`draft` 使用布尔值 `true` 或 `false`，无需引号。`description`、`tags`、`categories`、`cover` 可按需填写。`categories` 用于「随笔」等宽泛分类，`tags` 用于「摄影」等具体主题。相同主题沿用已有名称，标签写在 frontmatter 中。

新文章的文件夹名与 `slug` 保持一致。发布后固定 `slug`，改标题时也保留原值，让 `/posts/<slug>/` 的链接继续有效。公开示例保留原中文地址 `/posts/markdown写文模板/`。

## 正文与目录

正文从导语开始，页面会用 `title` 渲染一级标题。`##` 和 `###` 自动生成文章目录，`####` 及更深的标题不进入目录。文章页在窄屏上提供可展开的目录。正文无需另写 `#` 标题或手写目录，`[TOC]` 不会生成目录。

Writing 自动按日期倒序列出文章，并按年份分组。添加文章时只需维护各自的 `index.md`。

以下 Markdown 可以复制到正文中，代码围栏的开头注明语言。

````markdown
今天沿河走了一段，想记下沿途看到的景色。
这一段可以用 **粗体** 标出重点，也可以用 *斜体* 表示强调。

## 河边

### 出发前

- 水壶
- 相机

> 在这里写引用，并保留出处。

[外部参考](https://example.com)
[站内文章示例]({{< relref "/posts/markdown-example" >}})

```python
print("Hello, Hugo!")
```

| 路段 | 用时 |
| --- | --- |
| 从桥到河湾 | 20 分钟 |
````

站内文章链接使用 Hugo 的 `relref`。示例中的路径对应文章目录，Hugo 会解析为现有的中文地址。

## 封面和正文图片

把用于发布的图片放在文章目录里。文件名用小写英文和连字符，格式可用 JPG、PNG 或 WebP。正文图片请写能说明内容的替代文字。

```yaml
cover: cover.jpg
```

```markdown
![夕阳下的河湾](river.jpg)
![桥下的倒影](images/river.jpg)
```

有封面时才添加 `cover`，路径相对于当前文章目录，也可指向子目录。封面同时用于文章页和分享预览。留空或省略时，文章页省略封面，分享预览使用站点默认图。封面文件名写错或指向非图片资源会导致构建报错。已有的 `https://`、`http://` 图片地址和 `/images/` 下的站点级图片路径也可以继续使用，新文章优先使用同目录图片。

正文照片在放进目录前请导出为 sRGB，长边建议不超过 2560 像素，并控制文件体积、清除 GPS 等隐私元数据。Hugo 按发布文件使用这些图片，缩图和脱敏应在导出时完成。

请把原片、密钥、私有资料和下载附件留在内容目录之外。内容目录中的源文件进入公开 Git 仓库后可被读到，即使文章带有 `draft: true`。

## 草稿、预览与确认

正常构建会跳过草稿和日期在未来的文章。在仓库根目录运行以下命令可预览草稿，打开 `http://127.0.0.1:1314/`。

```sh
hugo server --port 1314 -D
```

如果已有预览服务且能预览草稿，复用端口 `1314`。已有服务的参数不符合当前预览需求时，先停掉原服务，再在同一端口启动。请检查 Writing 列表、标题、日期、目录、正文图片、封面、站内外链接，以及手机宽度下的页面和折叠目录。准备完毕后把 `draft` 改为 `false`，再做一次普通构建检查。

```sh
hugo --minify
```

`draft: false` 只允许构建收录，Git 推送由站点主人明确同意后执行。当前 GitHub Actions 在推送到 `main` 时构建并部署 GitHub Pages。未来日期由每次构建判断，GitHub Actions 不会在文章日期到来时自动触发。

`hugo.toml` 的 `baseURL` 当前为空，本地仍可预览。正式发布前填入最终站点 URL，同时在 `static/robots.txt` 添加对应的 sitemap 地址。

## 让 AI 维护

- 「用 `templates/article/` 新建一篇标题为《河边散步》的草稿。素材是下面的文字和照片，保留 `draft: true`，等我确认再公开。」
- 「只修改《河边散步》的正文，保留原有 slug 和日期。请保留原文事实、引用和来源。」
- 「在 About 的项目列表加入下面这项经历，只改 `data/profile.yaml` 中对应的字段。」

请 AI 先核对目标文章或资料字段，保留原文事实和引用，改完后预览检查。未经明确要求，不提交、不推送、不部署，也不删除其他文章或照片。
