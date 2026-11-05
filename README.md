# 清新夏日水岸 - 作品集网站

这是一个基于纯前端的个人技术美术作品集原型：

- 首屏：交互式 WebGL 水面 shader，支持鼠标/触控涟漪反馈
- 漂浮物：标题、Demo Reel 木板、荷叶和莲花的柔和物理漂浮
- 交互：拖拽、惯性、边界约束、对象间碰撞和反馈
- Overlay：Demo Reel 全屏视频弹窗，支持遮罩关闭与 Esc 关闭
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
请在该文件中替换你自己的项目内容、媒体链接和 Demo Reel 地址。

## 可扩展项

- `css/styles.css`：视觉系统与动画、配色、卡片样式
- `js/app.js`：物理和交互主逻辑
- `data/site-content.json`：全部项目和身份文案

## 项目封面

Water Ball、Procedural Jellyfish、Chinese Dreamcore、The PAIGE、Aquarium Zen、Gnome More Shrooms、Toymare 的详情页均以 `.project-cover` section 展示标题和背景媒体。共用 `css/project-cover.css` 与 `js/project-cover.js`。

更换封面时，编辑对应 HTML 中 `.project-cover__media` 内的 `img src`，或 `video` 的 `poster` 与 `source src`。视频使用静音循环，提供暂停按钮，滚出视口时暂停，并尊重系统的减少动态效果设置。标题保留在 `.project-cover__content` 内。

Aquarium 的封面视频来自 `assets/aquarium/c1-demo-reel.mp4` 的 23–31 秒，裁去录屏界面，导出为 `cover.mp4`；`cover.jpg` 是该片段首帧。

Procedural Jellyfish 与 Chinese Dreamcore 使用全宽视频封面。两页的循环短片及对应海报分别位于 `assets/jellyfish/video/jellyfish_hero.*` 与 `assets/millenium/video/millenium_hero.*`。

## Procedural Jellyfish

水母项目页为 `jellyfish.html`，首页作品卡片通过 `data/site-content.json` 的 `locales.en.content.tech` 与 `locales.zh-CN.content.tech` 接入；`js/app.js` 保留相同的英文备用入口。页面沿用现有项目页的导航、字体与配色。

启动上述静态服务器后访问 `http://localhost:8080/jellyfish.html`。媒体位于 `assets/jellyfish/`，来源为 `hw03-jellyfish` 的实际作品截图和动画；保留原图用于放大查看，网页使用压缩派生图。Houdini 工程与课程示例素材不进入网站公开资源。

五张分部节点图从 `jellyfish1.hipnc` 的实际网络重新截取，整体 `nodes/network.png` 保留仓库原图。源 `tentacles.png` 对应口腕（网页 `modules/arms`），源 `arms.png` 对应边缘细触须（网页 `modules/hair`）。视频仅做网页加载优化，帧内容、速度和水印保持不变。

Process 区域使用 `assets/jellyfish/video/jellyfish_process_demo.mp4`：33.6 秒、1920×1080、30 fps 的实际 Houdini 节点输出截图剪辑。审查 93 个节点并保存 112 张输出截图后，筛选 42 个具有可见变化的步骤，每镜头 0.8 秒，按五个部件与逐步合并排列。画面以截图为背景，仅保留右上角简短操作说明与左下角节点名，不含章节卡、片头或片尾；附海报与 VTT 章节。完整动画、节点过程与结构拆解三段正文视频均默认静音自动循环，可同时播放，也可单独暂停或拖动进度条。

过程视频的原始截图、节点审查、时间索引与可复现脚本保存在 `/Users/muyan/Documents/Codex/2026-11-04/jellyfish_presentation/`，不随网站发布。源 HIP 文件未改动。

Anatomy 区域另有 `jellyfish_structure_demo.mp4` 结构动画：12 秒、1080p / 24 fps，将倾斜水母的五个部件沿局部 Y 轴拆开并重新合拢。原工程备份、独立可编辑 HIP 和 288 张 Houdini 连续帧位于 `/Users/muyan/Documents/Codex/2026-11-04/jellyfish_structure/`；网站仅使用最终视频与海报。

## Chinese Dreamcore / Procedural Building

建筑作品页为 `millenium.html`，本地预览地址为 `http://localhost:8080/millenium.html`。页面沿用现有项目页的导航、字体、深色配色与图片放大交互；首页中英文作品卡片通过 `data/site-content.json` 接入，`js/app.js` 保留备用入口。

素材位于 `assets/millenium/`：当前场景主视图与简洁节点输出视频展示 `millenium.hipnc` 的结果；`hw04-buildings/media/` 提供项目变体、部件研究、参数对比、实际节点截图与带来源说明的参考照片。原始 PNG 保留用于放大，效果图缩略图使用 WebP。空调明确标注为导入模型，贡献为适配与程序化集成。

`video/millenium_process_demo.mp4` 为 32 秒、1920×1080、30 fps 的节点输出截图剪辑：筛选 40 个有可见变化的步骤，每张停留 0.8 秒，仅叠加右上简短操作说明与左下节点名，先展示各部件，再合成完整建筑。原始截图与工程备份位于 `/Users/muyan/Documents/Codex/2026-11-04/millenium_presentation/`；`video/building_controls_demo.mp4` 为已三倍速的真实工具操作录屏，保留现有速度，不二次加速。楼层堆叠和 12 个立面、结构及细节部件各有一段制作过程视频，位于 `video/components/`，与对应节点图一起展示。正文的 15 段视频默认静音自动循环，可同时播放，也可单独暂停或拖动进度条。工程、依赖和生成脚本不进入公开资源目录。
