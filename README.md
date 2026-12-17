# 清新夏日水岸 - 作品集网站

这是一个基于纯前端的个人技术美术作品集原型：

- 首页自动静音循环播放 60 秒技术美术作品集，标题支持指针互动。
- 点击 Demo Reel 从头有声播放正片。点击返回、按 Esc 或播放结束后，背景从暂停处继续静音循环。
- 项目区：Games / Tech Art & Graphics / Digital Art 三个区块，组件化渲染

## 快速启动

1. 在终端进入项目目录：

```bash
cd /Users/muyan/Documents/personal-website
```

2. 启动本地静态服务器（任意方式），示例：

```bash
python3 -m http.server 8080
```

3. 打开浏览器访问：

`http://localhost:8080`

## 文案来源

页面文案读取自：`data/site-content.json`。
中英文的 `content.identity.demoReel` 和 `js/app.js` 中的备用地址都指向 `assets/demo-reel/reel.mp4`。这份 1080p 正片保留字幕、章节和原配乐，点击后才开始加载。

`index.html` 使用同一剪辑的 720p 无声背景版 `assets/demo-reel/background.mp4` 和首帧 `poster.jpg`。背景版省去了剪辑时添加的标题和说明，避免与首页文字重叠。部署时只需带上 `assets/demo-reel/` 中的三个文件，无需上传 `DemoReel/` 工作目录。

## 可扩展项

- `css/styles.css`：视觉系统与动画、配色、卡片样式
- `js/app.js`：物理和交互主逻辑
- `data/site-content.json`：全部项目和身份文案

## 项目封面

Ruin Reclamation、Water Ball、Procedural Jellyfish、Chinese Dreamcore、The PAIGE、Aquarium Zen、Gnome More Shrooms、Toymare 的详情页均以 `.project-cover` section 展示标题和背景媒体。共用 `css/project-cover.css` 与 `js/project-cover.js`。

更换封面时，编辑对应 HTML 中 `.project-cover__media` 内的 `img src`，或 `video` 的 `poster` 与 `source src`。视频使用静音循环，提供暂停按钮，滚出视口时暂停，并尊重系统的减少动态效果设置。标题保留在 `.project-cover__content` 内。

Aquarium 的封面视频来自 `assets/aquarium/c1-demo-reel.mp4` 的 23–31 秒，裁去录屏界面，导出为 `cover.mp4`；`cover.jpg` 是该片段首帧。

Procedural Jellyfish 的视频封面和海报位于 `assets/jellyfish/video/jellyfish_hero.*`。Chinese Dreamcore 使用四张同机位渲染图，在封面拖动即可对比。

## Ruin Reclamation / 废墟新生

本地预览地址为 `http://localhost:8080/ruin-reclamation.html`。首页卡片和详情页译文位于 `data/site-content.json`。卡片的 `media.fit` 设为 `contain`，以便竖屏展示完整的石墙。详情页沿用 Chinese Dreamcore 的图文布局和图片放大功能。

页面根据 [Ruin Reclamation 仓库](https://github.com/5660-finalproj/ruin-reclamation) 的 README 和 CIS 5660 期末演示稿编写。Jacky Pan 负责植被 HDA，Anna Dai 负责结构 HDA。渲染和过程截图取自仓库的 `media/` 目录，存放在 `assets/ruin-reclamation/`。

[藤蔓寻路](http://localhost:8080/ruin-reclamation.html#pathfinding) 用 Mermaid 流程图展示建图、选路和分枝入队。下方可展开查看最终场景 `vein_ruin_demo.hipnc` 中三个 VEX 节点的代码片段。中英文图源为 `assets/ruin-reclamation/growth-en.mmd` 和 `growth-zh.mmd`。使用 Mermaid 11.12.2 将图源导出为同名 SVG，再把方向从 `flowchart LR` 换成 `flowchart TB`，导出为 `*-vertical.svg` 供窄屏使用。页面直接加载本地 SVG。

[环境数据缓存](http://localhost:8080/ruin-reclamation.html#environment-cache) 使用 `vein_ruin_demo.hipnc` 第 120 帧（墙体 age 为 0.5）的 `PathConstructor/score_node_environment` 输出。四张 `nodes-*.webp` 采用同一视角，仅展示砖石上的寻路图，排除布面节点。`nodes.json` 的每行依次为 Houdini 点号、图中 x 和 y 像素坐标（1600 × 960）、`moisture`、`crevice`、`sunlight` 和 `score_environment`。页面读取 Houdini 算好的值并显示三位小数。本场景的权重分别为 0.94、0.913 和 2.268，前三张图的色标范围为 0–1，环境分为 0–4.121。更新相机或几何时需同步导出四张图及坐标数据。

[落地碎砖上的生长](http://localhost:8080/ruin-reclamation.html#off-wall) 对应演示稿第 11 页。五张过程图依次展示坍塌后的砖堆、Vellum 布料贴合、连接布面与砖边、选择生长路径，以及沿曲线生成茎叶。只有分配到地面的根点沿布面生长，最后两张图还包含爬墙藤。

`video/final.mp4` 是 15 秒成片，`video/collapse.mp4` 展示常春藤长成后的坍塌实验。`video/vine.mp4` 截取自 `m1_vegetation.mov` 中的 Houdini 视口。生长进度滑杆同步定位 `mesh.mp4` 和 `sprites.mp4` 的预渲染画面，两个版本均用 10 秒展示常春藤从 age 0 长到 1 的过程。

## Procedural Jellyfish

水母项目页为 `jellyfish.html`，首页作品卡片通过 `data/site-content.json` 的 `locales.en.content.tech` 与 `locales.zh-CN.content.tech` 接入；`js/app.js` 保留相同的英文备用入口。页面沿用现有项目页的导航、字体与配色。

启动上述静态服务器后访问 `http://localhost:8080/jellyfish.html`。媒体位于 `assets/jellyfish/`，来源为 `hw03-jellyfish` 的实际作品截图和动画；保留原图用于放大查看，网页使用压缩派生图。Houdini 工程与课程示例素材不进入网站公开资源。

五张分部节点图从 `jellyfish1.hipnc` 的实际网络重新截取，整体 `nodes/network.png` 保留仓库原图。源 `tentacles.png` 对应口腕（网页 `modules/arms`），源 `arms.png` 对应边缘细触须（网页 `modules/hair`）。视频仅做网页加载优化，帧内容、速度和水印保持不变。

Process 区域使用 `assets/jellyfish/video/jellyfish_process_demo.mp4`：33.6 秒、1920×1080、30 fps 的实际 Houdini 节点输出截图剪辑。审查 93 个节点并保存 112 张输出截图后，筛选 42 个具有可见变化的步骤，每镜头 0.8 秒，按五个部件与逐步合并排列。画面以截图为背景，仅保留右上角简短操作说明与左下角节点名，不含章节卡、片头或片尾；附海报与 VTT 章节。完整动画、节点过程与结构拆解三段正文视频均默认静音自动循环，可同时播放，也可单独暂停或拖动进度条。

过程视频的原始截图、节点审查、时间索引与可复现脚本保存在 `/Users/muyan/Documents/Codex/2026-11-04/jellyfish_presentation/`，不随网站发布。源 HIP 文件未改动。

Anatomy 区域另有 `jellyfish_structure_demo.mp4` 结构动画：12 秒、1080p / 24 fps，将倾斜水母的五个部件沿局部 Y 轴拆开并重新合拢。原工程备份、独立可编辑 HIP 和 288 张 Houdini 连续帧位于 `/Users/muyan/Documents/Codex/2026-11-04/jellyfish_structure/`；网站仅使用最终视频与海报。

## Chinese Dreamcore / 中式梦核

本地预览 [项目页](http://localhost:8080/millenium.html) 和 [最终渲染对比](http://localhost:8080/millenium.html#final)。中英文文案和首页卡片位于 `data/site-content.json`，`js/app.js` 保留英文备用入口。

`assets/millenium/passes/` 对应工程输出 `breakdown_1080p_v001` 中的四张 1920 × 1080 图。替换时请保持白模、材质、灯光、体积云的顺序和同一机位。四阶段对比集中在封面，默认显示成片。点「完整画面」可切换到无遮挡的 16∶9 画面，拖动滑杆、点选阶段或直接拖动画面都可对比。交互和布局分别位于 `js/millenium.js` 和 `css/dreamcore.css`。

其余图片也在 `assets/millenium/` 下。

- `overview/textured-building.webp` 是单独取景、布光的单楼 Karma 渲染。首页卡片使用原有封面渲染图的 WebP 版本 `overview/dreamcore.webp`。
- `stairs/` 展示踏步、折返梯段、平台和扶手，采用演示配色。`billboards/` 包含三种尺寸的独立渲染和 12 张 AI 生成的原比例店招贴图。
- `wfc/` 展示布局测试、楼栋替换与连桥。种子 17 和 18 来自早期测试，最终场景的种子为 74。
- `clouds/` 展示点阵、平滑球体、噪声和体积渲染。平滑球体图为关闭噪声的对照，制作时先对源球体施加噪声再复制。

成片之后先展示 WFC 的布局过程，切换选项可比较种子和查看连桥。建筑章节将参数操作录屏和带材质的单楼渲染并排展示。[部件拆解](http://localhost:8080/millenium.html#structure) 默认显示电线，可点击标签或使用键盘方向键切换电线、水管、立面开洞和[楼梯](http://localhost:8080/millenium.html#stairs)。招牌章节可切换成品、12 张贴图与安装方式。

页面共展示 5 段视频和 4 张节点图。视频进入视口时静音循环，离开后自动暂停。开启减少动态效果后，可手动播放。Houdini 工程和渲染缓存均保留在公开资源目录之外。
