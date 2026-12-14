# Peng Zhe · Personal Research Hub

新版工作目录是 site。根目录历史 HTML 是 Hexo 部署快照，保留供回滚，切勿手工修改。只有 site/dist 由 Pages Action 发布。旧系统的 hexo deploy 可能重写远端历史，切换后请停止使用旧发布命令。

## 日常写作

1. 使用 Node.js 24 LTS、Git for Windows。首次预览需要联网下载 npm 依赖。双击 preview.bat 构建并打开预览，改稿后关闭预览再重新运行。开发时也可在 site 下运行 npm run dev，全文搜索需生产构建。
2. 在本地 private 目录中写未公开内容。不要把含有隐私的文件或患者数据放入 site。确认可公开后，从 site/templates 复制论文笔记或汇报模板到 site/content，文件名用英文小写、数字及单个连字符，例如 ultrasound-eval.md。文件名决定地址，发布后保持稳定。
3. 填写标题、摘要、日期（YYYY-MM-DD）、非空 tags 和 category。研究笔记当前使用“数据集和基准测试”类别；类别由 Markdown 中的 category 设置。保留模板的 type 不变。检查引用与图片后，最后将 status 改为 public。请勿将模板占位文字作为事实发布。
4. 图片仅放 site/static/img，文件名用英文或数字，支持 PNG、JPG、WebP、AVIF、GIF。Markdown 写法为 ![说明](/img/example.png)。公式用单个或双个美元符号，代码使用三个反引号和语言名，参考资料用普通 Markdown 链接。二级、三级标题生成目录。
5. 所有公开条目自动进入相应页面和全文检索。研究文章按日期排序，月份归档、标签、分类可组合筛选。RSS 在 /rss.xml。

| 模板 | 用途 |
| --- | --- |
| literature.md | 论文阅读笔记与个人心得 |
| report.md | 每次与导师汇报的记录 |

网站导航仅包含首页、研究笔记、汇报和关于。首页显示近期公开笔记；研究笔记页汇总全部公开笔记，并按 Markdown 中填写的类别、标签和日期筛选。

## 隐私

private 与 site 同级。它不在集合、静态目录或部署目录中，并由 Git 忽略。不要把私密记录放在模板、源码、Git 历史、旧站目录或 public 下。不要使用 git add -f。公开仓库的源文件对所有人可见，切换 Pages 发布方式也不能隐藏源码。

npm run build 先执行 scripts/check.mjs，校验显式公开状态、日期、关联、文件路径、符号链接、受跟踪的私有路径、私有文件内容哈希和保留标记 PZ_PRIVATE_ONLY。随后 Astro 校验集合并构建，Pagefind 建索引，最后复查 dist、压缩索引、站内引用与锚点。检查不能识别被改写且误标 public 的敏感文字或图片，请在发布前人工核对。全站不提供私有访问入口。

## 发布

首次上线需要主页仓库管理员在 Settings → Pages → Build and deployment → Source 选择 GitHub Actions，并确认 SSH 推送权限。仅在决定上线后操作。目标为 ZhePeng-code/zhepeng-code.github.io 的 main。旧源码仓库 JinXi-Blog 不参加部署。

双击 publish.bat，检查变更清单，输入大写 PUBLISH 才会提交和普通推送。首次会包含新版源码、图谱和模板。回车取消。脚本拒绝其他分支、已有暂存、未允许的路径和远程领先等情况。没有新内容时正常结束。网络失败后核对 Git 状态，若只有上一次脚本留下的一条未推送提交，可原样重试。发生冲突先人工合并，不要强制推送。

只想验收可在本目录执行 .\publish.bat --check。工作流监听 main 或由 Actions → Research Pages → Run workflow 触发，选择 main。官方 withastro/action 安装依赖并执行 npm run build，仅上传 site/dist。成功后由 deploy-pages 部署到 https://zhepeng-code.github.io/ 。推送成功不代表部署完成，请查看 Actions 日志。

## 迁移记录与验收

2026-12-14 审查时，Hexo 8.1.2 + Butterfly 5.6.0 源码位于 JinXi-Blog/main（e5b0407），有未提交修改。Hexo Git 部署目标为主页仓库 main（38d4ebc）。旧导航包括 Home、Research、Benchmarks、Experiments、Notes、About 与两份 CV，另有 Datasets 和 Reports。旧功能包括搜索、图谱过滤、代码复制、草稿和分类归档。新版使用 Astro 7 内容集合、Markdown、KaTeX、Shiki、原生 CSS 和 Pagefind。

保留两份双语简历、头像、106 条数据集的全部 CSV 字段、来源与许可。旧标签、分类及年月地址转到对应归档。旧 Notes 中 n0、SG-Nav、PPO 三篇只有链接，未找到正文，地址回到研究笔记。旧 MCP 笔记已按用户要求从新版公开内容移除。数据集图谱说明仅使用已有公开元数据，未添加未验证的实验和报告。

本地核查覆盖 125 个原站索引路径、132 个新 HTML 文件、静态资源、搜索、移动布局、主题、代码复制、公式、临时新增内容、隐私拦截和隔离 Git 仓库发布。外部论文及数据下载的可用性取决于提供方。线上权限和实际部署需首次上线时核验。