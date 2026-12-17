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

Fireball、Ruin Reclamation、Water Ball、Procedural Jellyfish、Chinese Dreamcore、The PAIGE、Aquarium Zen、Gnome More Shrooms、Toymare 的详情页均以 `.project-cover` section 展示标题和背景媒体。共用 `css/project-cover.css` 与 `js/project-cover.js`。

更换封面时，编辑对应 HTML 中 `.project-cover__media` 内的 `img src`，或 `video` 的 `poster` 与 `source src`。视频使用静音循环，提供暂停按钮，滚出视口时暂停，并尊重系统的减少动态效果设置。标题保留在 `.project-cover__content` 内。

Aquarium 的封面视频来自 `assets/aquarium/c1-demo-reel.mp4` 的 23–31 秒，裁去录屏界面，导出为 `cover.mp4`；`cover.jpg` 是该片段首帧。

Procedural Jellyfish 的视频封面和海报位于 `assets/jellyfish/video/jellyfish_hero.*`。Chinese Dreamcore 使用 30 秒短片作为封面，在镜头拆解区展示四张同机位渲染图的拖动对比。

首页的 Procedural Jellyfish 和 Ruin Reclamation 卡片通过 `coverVideo` 播放各自的 `video/preview.mp4`。水母预览取自 `jellyfish_hero.mp4`，将水母居中并把背景调为黑色。废墟预览保留 `final.mp4` 中完整的坍塌和植被生长过程。两张卡片在系统启用减少动态效果时显示静态海报。

## The PAIGE

[镜头拆解](http://localhost:8080/paige.html#scene) 和 Chinese Dreamcore 共用 `js/render-passes.js` 与 `css/render-passes.css`。拖动滑杆浏览全部阶段，点击阶段名查看整张图，直接拖动画面对比相邻两档。滑杆每段占 100 个刻度，图片与按钮按相同顺序排列。Paige 的阶段说明取自各图的 `alt` 文本。

六档均为 1920 × 1080。前四档用 Nori 按最终机位渲染，每像素 512 次采样，光圈半径为 0，网页用图位于 `assets/paige/passes/`。第一档只有纯色材质和窗边点光源，第二档添加人物与书页纹理，第三档把书页上的符文作为发光遮罩，第四档加入均匀体积介质。最后两档沿用 `denoise-wide-off.png` 和 `final-render.png`，分别展示开启景深和应用中值滤波后的效果。此前的独立渲染图 `assets/paige/no-textures-no-medium.png` 保留了景深，单独存放。

重渲第二档时，书页漫反射纹理使用 `(u, 1 - v)`，与第三档面光源默认开启的 `flipV` 保持一致。只对带符文的书页调整纹理坐标，人物贴图保持原方向。

六个章节的代码片段直接写在 `paige.html` 的 `details` 中，行号对应本地 `nori-26sp` 的 `1def1aa` 版本。`js/paige.js` 只负责语法高亮。修改片段时同步核对文件名、行号和 `data/site-content.json` 中的中英文说明。

## Fireball / 火球

[项目封面](http://localhost:8080/fireball.html) 使用同一套 WebGL 着色器录制的 360° 环绕视频 `assets/fireball/hero.mp4` 和海报 `hero.webp`。封面只展示标题和循环视频，参数控制位于下方的[实时预览](http://localhost:8080/fireball.html#preview)。

实时预览使用 WebGL 2 绘制三个同心球壳。拖动或按方向键旋转视角，空格键暂停或播放。尾焰长度、表面起伏和火焰覆盖分别控制 `tailAmplitude`、`sineAmplitude` 和 `perlinThreshold2`。网站初始值与重置值由 `fireball.html` 中的滑杆定义，分别为 0.70、0.07 和 0.48。封面视频和分层合成图均采用 0.70 的尾焰长度。单独查看外层波纹时，不透明度从 0.06 提至 0.48，完整合成仍使用原值。

`fireball-project-src/` 保留了 [hw01-fireball 的 6be6531 版本](https://github.com/jackypan-muyan/hw01-fireball/tree/6be65312b80b41ac1c112b390611c74b317e1cbc) 的全部 23 个文件。新增的 `portfolio/renderer.ts` 复用原版球体、着色器封装和四个 GLSL 文件。桌面端细分 6 次，触屏设备采用 5 次，原版编辑器默认 8 次。在项目目录内运行 `npm run dev` 可打开原版编辑器。

修改着色器或渲染器后，从网站根目录执行以下命令更新 `assets/fireball/renderer.js`。静态网站直接加载此文件，页面布局与交互分别位于 `fireball.html`、`css/fireball.css` 和 `js/fireball.js`。

```sh
cd fireball-project-src
npm ci
node portfolio/build.mjs
```

首页卡片与不支持 WebGL 2 的设备使用实机录制的 `assets/fireball/preview.mp4` 和首帧 `cover.webp`。几何拆解使用低细分、遮罩着色和无贴图表面三张诊断图。材质图组固定在同一视角与动画时间 2.2 秒，可在独立图层和逐层叠加之间切换。上游 README 中署名 Aidan Gideon 的图片只作为原始课程资料保留。

## Ruin Reclamation / 废墟新生

本地预览地址为 `http://localhost:8080/ruin-reclamation.html`。首页卡片和详情页译文位于 `data/site-content.json`。卡片的 `media.fit` 设为 `contain`，以便竖屏展示完整的石墙。详情页沿用 Chinese Dreamcore 的图文布局和图片放大功能。

页面根据 [Ruin Reclamation 仓库](https://github.com/5660-finalproj/ruin-reclamation) 的 README、CIS 5660 期末演示稿和 Houdini 场景输出编写。Jacky Pan 负责植被 HDA，Anna Dai 负责结构 HDA。原项目的 Karma 成片和过程截图保存在 `assets/ruin-reclamation/`。

详情页的环绕封面和分步演示使用 `assets/ruin-reclamation/reel/` 中的网页副本。母版来自本地 `DemoReel/Ruin_Reclamation/Leaf_Surface/` 的展示灯光版，用 Houdini 几何与模拟缓存在 Metal 中离屏渲染。网页只引用导出的 MP4 和 WebP，部署时无需上传母版。封面用镜头 01 正反向循环。启用减少动态效果时保留静态海报与手动播放。

[藤蔓寻路](http://localhost:8080/ruin-reclamation.html#pathfinding) 用 Mermaid 流程图展示建图、选路和分枝入队。下方可展开查看最终场景 `vein_ruin_demo.hipnc` 中三个 VEX 节点的代码片段。中英文图源为 `assets/ruin-reclamation/growth-en.mmd` 和 `growth-zh.mmd`。使用 Mermaid 11.12.2 将图源导出为同名 SVG，再把方向从 `flowchart LR` 换成 `flowchart TB`，导出为 `*-vertical.svg` 供窄屏使用。页面直接加载本地 SVG。

[环境数据缓存](http://localhost:8080/ruin-reclamation.html#environment-cache) 使用 `vein_ruin_demo.hipnc` 第 120 帧（墙体 age 为 0.5）的 `PathConstructor/score_node_environment` 输出。四张 `nodes-*.webp` 采用同一视角，仅展示砖石上的寻路图，排除布面节点。`nodes.json` 的每行依次为 Houdini 点号、图中 x 和 y 像素坐标（1600 × 960）、`moisture`、`crevice`、`sunlight` 和 `score_environment`。页面读取 Houdini 算好的值并显示三位小数。本场景的权重分别为 0.94、0.913 和 2.268，前三张图的色标范围为 0–1，环境分为 0–4.121。更新相机或几何时需同步导出四张图及坐标数据。

[落地碎砖上的生长](http://localhost:8080/ruin-reclamation.html#off-wall) 保留演示稿中展示砖堆、布面贴合和跨表面连边的三张图。镜头 02 按生长时序展开选定路径。[参数对比](http://localhost:8080/ruin-reclamation.html#growth-controls) 从镜头 03、04 各提取三张同机位静帧。分枝概率 0%、12%、24.7% 分别产生 11、142、645 条路径。贴地根点配额按 11 个根点四舍五入，0%、50%、100% 分别对应 0、6、11 个贴地根点。

[叶片](http://localhost:8080/ruin-reclamation.html#leaves) 使用镜头 05 的叶脉和三角网格静帧、11 的叶面扫光、06 的单枝生长和 07 的窗顶分解。生长进度滑杆同步定位 `mesh.mp4` 和 `sprites.mp4` 的原始预渲染画面，两者时长均为 10 秒。

`video/final.mp4` 是 15 秒成片。[动态实验](http://localhost:8080/ruin-reclamation.html#dynamics) 将镜头 09 的 Vellum 引导线状态与原有 `video/collapse.mp4` 并列展示。两段来自不同输出，各自播放，不能按帧对应。

## Procedural Jellyfish

水母项目页为 `jellyfish.html`，首页作品卡片通过 `data/site-content.json` 的 `locales.en.content.tech` 与 `locales.zh-CN.content.tech` 接入；`js/app.js` 保留相同的英文备用入口。页面沿用现有项目页的导航、字体与配色。

启动上述静态服务器后访问 `http://localhost:8080/jellyfish.html`。媒体位于 `assets/jellyfish/`，来源为 `hw03-jellyfish` 的实际作品截图和动画；保留原图用于放大查看，网页使用压缩派生图。Houdini 工程与课程示例素材不进入网站公开资源。

五张分部节点图从 `jellyfish1.hipnc` 的实际网络重新截取，整体 `nodes/network.png` 保留仓库原图。源 `tentacles.png` 对应口腕（网页 `modules/arms`），源 `arms.png` 对应边缘细触须（网页 `modules/hair`）。视频仅做网页加载优化，帧内容、速度和水印保持不变。

Process 区域使用 `assets/jellyfish/video/jellyfish_process_demo.mp4`：33.6 秒、1920×1080、30 fps 的实际 Houdini 节点输出截图剪辑。审查 93 个节点并保存 112 张输出截图后，筛选 42 个具有可见变化的步骤，每镜头 0.8 秒，按五个部件与逐步合并排列。画面以截图为背景，仅保留右上角简短操作说明与左下角节点名，不含章节卡、片头或片尾；附海报与 VTT 章节。完整动画、节点过程与结构拆解三段正文视频均默认静音自动循环，可同时播放，也可单独暂停或拖动进度条。

过程视频的原始截图、节点审查、时间索引与可复现脚本保存在 `/Users/muyan/Documents/Codex/2026-11-04/jellyfish_presentation/`，不随网站发布。源 HIP 文件未改动。

Anatomy 区域另有 `jellyfish_structure_demo.mp4` 结构动画：12 秒、1080p / 24 fps，将倾斜水母的五个部件沿局部 Y 轴拆开并重新合拢。原工程备份、独立可编辑 HIP 和 288 张 Houdini 连续帧位于 `/Users/muyan/Documents/Codex/2026-11-04/jellyfish_structure/`；网站仅使用最终视频与海报。

## Chinese Dreamcore / 中式梦核

本地预览 [项目页](http://localhost:8080/millenium.html)和[渲染分层对比](http://localhost:8080/millenium.html#shots)。中英文文案和首页卡片位于 `data/site-content.json`，`js/app.js` 保留英文备用入口。

`assets/millenium/video/reel/` 存放网站专用的 H.264 视频和海报。首页项目卡片使用 6 秒夕阳连桥预览 `sunset-preview.mp4`，原光照版本保留为 `preview.mp4`。项目页封面使用夕阳开场的 30 秒精选 `reel.mp4`，宽度不超过 767 像素时使用 `reel-mobile.mp4`。网站无需读取工作目录 `DemoReel/`。

`assets/millenium/passes/sunset/` 是默认的 Metal 夕阳版。滑杆从白模开始，依次展示材质和夕阳灯光，到第四步才加入体积云。前三步不使用距离雾或体积云。最后一步和项目封面使用完整镜头的第 68 帧，原图为 `assets/millenium/overview/sunset-final.png`。切换到 Karma 原版可查看 `assets/millenium/passes/` 下对应 `breakdown_1080p_v001` 的四张图。每组图片内部保持同一机位。滑杆交互和布局分别位于 `js/render-passes.js` 和 `css/render-passes.css`。

其余图片也在 `assets/millenium/` 下。

- `overview/textured-building.webp` 是单独取景、布光的单楼 Karma 渲染。连桥示例和放大图使用新版夕阳成片。
- `stairs/` 展示踏步、折返梯段、平台和扶手，采用演示配色。`billboards/` 包含三种尺寸的独立渲染和 12 张 AI 生成的原比例店招贴图。
- `wfc/` 展示布局测试、楼栋替换与连桥。种子 17 和 18 来自早期测试，最终场景的种子为 74。
- `clouds/` 展示点阵、平滑球体、噪声和体积渲染。平滑球体图为关闭噪声的对照，制作时先对源球体施加噪声再复制。

成片之后先展示 WFC 的布局过程，切换选项可比较种子和查看连桥。建筑章节将参数操作录屏和带材质的单楼渲染并排展示。[部件拆解](http://localhost:8080/millenium.html#structure) 默认显示电线，可点击标签或使用键盘方向键切换电线、水管、立面开洞和[楼梯](http://localhost:8080/millenium.html#stairs)。招牌章节可切换成品、12 张贴图与安装方式。

页面保留 5 段原有操作和组件视频及 4 张节点图。封面和内嵌视频进入视口时静音循环，离开后自动暂停。开启减少动态效果后，可手动播放。Houdini 工程和渲染缓存均保留在公开资源目录之外。
