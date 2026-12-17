# Water Ball · Material & Niagara study

个人网站中的独立静态页面：`/water-ball/`。首页作品集已加入入口。不需要 npm 或打包步骤。

在网站根目录运行：

```sh
python3 -m http.server 8088 --bind 127.0.0.1
```

然后访问 `http://127.0.0.1:8088/water-ball/`。需要 HTTP 服务与 WebGL 2，不能直接双击 HTML 用 `file://` 运行。

## 展示内容

- 11 个教学层：保留原有 8 层水材质（几何起伏、UV 流动、细节法线、水色、反射与高光、泡沫、扰动、透明度与折射），随后加入 WaterDrop 水滴、WaterCurtain SDF 水帘和 Splash Sprite。
- 实时 GLSL 预览；37 秒一轮，逐层加入后停留在完整效果，再从基础球体重新开始。UV 按原始速度连续流动，层间淡入只控制显示权重，避免切层时重新缩放累计时间造成快转。
- 播放/暂停、连续进度滑块、0.5×/1×/2×速度、独立冻结水流、鼠标/触控/方向键调整视角。
- 单层与累积预览各 11 张，使用同一时间点（t=3s）的 shader 输出，便于对比。
- 逐层拆解采用两列：左列展示材质与特效预览，向下箭头串联 11 层；第 10 层单独对照 SDF 材质与由同一距离场生成的 Height Map，其余层展示逐层累积效果。右列说明输入、计算与组合逻辑，并保留节点截图占位；第 10 层聚焦 SDF、派生高度与法线，不重复展示基础水材质的八张纹理。窄屏时每组上下排列。数学细节保留在原始节点图与来源文件中。
- 独立 Niagara section 展示四个原始 emitter 的分工、生成与更新逻辑，并预留系统节点截图。WaterDrop 和 Splash 各保留一张动态发射器预览，分别支持拖动旋转、缩放、暂停和重置；下方水帘区域保留带符号距离场、最终切口遮罩、Height Map、完整材质四个对照输出。
- 整体视频占位和工程内已有的 Unreal 参考截图。
- 完整有效 graph 的 SVG（真实节点位置与连接）以及可核查的 JSON。

系统启用“减少动态效果”时，默认暂停循环和水流；仍可手动播放。WaterDrop 与 Splash 发射器预览各自控制播放和视角，互不影响，也不改变主预览。离屏画布与后台标签页暂停计算。

## 放入整体视频和节点截图

页面上的「本地预览」只在当前标签页读取本地文件，不上传、不保存到服务器；刷新后回到 `media.json` 的配置。

要让媒体永久随网站发布：

1. 将录屏放在 `water-ball/assets/overall.mp4`，建议 H.264 MP4。
2. 将各部分节点截图放在 `water-ball/assets/node-01.png` 等位置。
3. 编辑 `water-ball/media.json`，路径相对于 `water-ball/index.html`：

```json
{
  "overall": { "src": "./assets/overall.mp4", "poster": "./assets/unreal-reference.png" },
  "niagara": { "src": "./assets/niagara.png", "alt": "WaterBallParticle 系统与发射器" },
  "nodes": {
    "1": { "src": "./assets/node-01.png", "alt": "WPO 顶点位移节点图" },
    "2": { "src": "./assets/node-02.png", "alt": "UV 流动节点图" },
    "3": { "src": "./assets/node-03.png", "alt": "细节法线节点图" },
    "7": { "src": "./assets/node-07.png", "alt": "扰动节点图" },
    "9": { "src": "./assets/node-09.png", "alt": "WaterDrop Niagara 与水滴材质节点" },
    "10": { "src": "./assets/node-10.png", "alt": "WaterCurtain 双层 SDF 与水帘材质节点" },
    "11": { "src": "./assets/node-11.png", "alt": "Splash Sprite 与图集材质节点" }
  }
}
```

保留其他未填项目的空 `src`，页面继续显示对应 placeholder。视频使用播放控件、静音与循环的选择由浏览器用户控制；它与实时 GLSL 演示互相独立。

## 代码与来源

| 文件 | 用途 |
| --- | --- |
| `app.js` | 播放器、滑块、预览图、媒体占位及输入交互 |
| `renderer.js` | 原生 WebGL 2、球体网格、纹理加载、相机 |
| `shaders/water.vert.glsl` | 当前材质的 WPO 计算 |
| `shaders/water.frag.glsl` | 法线、调色、反射、泡沫、透明度与折射 |
| `shaders/uv.glsl` | 顶点与像素着色器共享的扰动偏移、各支路 UV 构造 |
| `shaders/scene.glsl` | 网页展示环境、背景网格与显示映射 |
| `stages.js` | 原 8 层水材质介绍，并组合 3 个新增特效层 |
| `vfx-stages.js` | 水滴、水帘、Splash 的介绍与来源对照数据 |
| `effects.js` | Niagara 预览的实例化 billboard 绘制与场景颜色采样 |
| `shaders/vfx.vert.glsl` | 粒子生成、年龄曲线、受力运动、尺寸与旋转 |
| `shaders/vfx.frag.glsl` | WaterDrop、Splash 与独立水帘材质 |
| `shaders/curtain.glsl` | 双层 SDF、球体让位切口、高度与法线 |
| `media.json` | 整体视频和各层节点截图的可替换路径 |
| `source/effective-parameters.json` | 实例覆盖合并母材质默认值，运行时直接注入 GLSL |
| `source/material-analysis.md` | 解析结论与对应关系 |
| `source/material-formulas.txt` | 当前有效图的精确公式与节点 ID |
| `source/material-graph.svg` | 229 个有效节点的布局和连接；可在新标签页放大 |
| `source/M_Water.normalized.json` | 完整母材质 graph 的机读数据 |
| [source/niagara-analysis.json](./source/niagara-analysis.json) / [.md](./source/niagara-analysis.md) | 四个 emitter 的恢复参数、曲线、renderer、有效模式与解析边界 |
| [source/vfx-materials.json](./source/vfx-materials.json) / [.md](./source/vfx-materials.md) | WaterDrop 与 Splash 材质的原始连接和参数 |
| [source/curtain-parameters.json](./source/curtain-parameters.json) / [curtain-analysis.md](./source/curtain-analysis.md) | SDF 原始参数、继承关系及节点对应 |
| [source/curtain-water-parameters.json](./source/curtain-water-parameters.json) | 水帘实例的完整有效水材质参数，运行时注入 GLSL |
| [source/water-curtain-original.hlsl](./source/water-curtain-original.hlsl) | 原 Custom 节点代码；保留作者 Jan Mroz (jaszunio15) 和 CC BY 3.0 署名 |
| `assets/provenance.json` / [vfx-provenance.json](./assets/vfx-provenance.json) | 原资产和导出纹理的哈希、尺寸、提取过程 |
| `tools/extract_textures.py` | 原纹理解压脚本；依赖本地 Unreal Oodle 库 |
| `tools/verify-global-uv.html` | 浏览器 GPU 检查：第七层扰动改变 WPO，第八层沿用，前六层单独查看不提前启用 |
| `tools/verify-vfx.html` | 浏览器 GPU 检查：三个 VFX、SDF 中间结果、动画差异与 GL 错误 |
| `tools/verify-drop.html` | 浏览器 GPU 检查：七种水滴视图、年龄透明度、贴图输入不随年龄变化、最终淡出与 GL 错误 |
| `tools/verify-emitter.html` | 浏览器 GPU 检查：两种发射器的独立视角、缩放、默认视角恢复与 GL 错误 |

已有 `source/*.raw.json` 保留水材质解析证据；新增 Niagara 和 VFX 的大型原始 JSON 留在临时提取目录，仓库保留精简分析。运行时读取水球与水帘的有效参数 JSON。原始 Unreal 工程没有被修改，也不随网站复制。

## 复刻范围

以当前 `.uasset` graph 为基础，而非旧 ShaderDebugInfo 缓存中的过时版本。水球 `M_Water_Inst` 为 Translucent / Unlit / Index of Refraction，原实例 `UseCurtainMask=false`。独立的 `M_WaterCurtain_Inst` 继承该实例并将此开关设为 `true`，新增水帘使用它自己的有效参数。网页前八层是对并行水材质分支的教学拆解，不是 Unreal 的八次 GPU draw pass；后三层展示 Niagara 的独立 sprite renderer。第二层先启用 UV 时间平移，第三层用尚未扰动的流动 UV 采样并混合两张法线，随后加入水色、反射与高光和泡沫。前六层的扰动偏移均为零，第七层渐入共享偏移，第八层加入透明度与折射并沿用偏移。

按展示要求，第七层的共享扰动作用于所有下游二维纹理采样：WPO 的渐变与低频噪声、两张细节法线、水色、泡沫和透明度。各支路先将偏移加到基础 UV，再按原有速度平移、按原有平铺数缩放，即 `(originalUV + offset + time × speed) × tile`；时间始终连续。扰动源 Water_normal 从基础 UV 生成偏移，不对自身递归扰动。反射与折射通过法线及位置响应，不另设二维纹理 UV。原 Unreal 图的两路 WPO 没有接入该偏移；将扰动扩展到 WPO 是本网页按要求增加的行为，原资产公式仍完整保留在 `source/material-formulas.txt`。

共享偏移以未位移的球面位置计算视线，避免位移结果反过来驱动自身的 UV；顶点与像素阶段使用同一段 GLSL 和显式 LOD 0 采样扰动源。

以下平台适配已与材质数学分开：

- UV sphere 使用 480 × 300 细分（144,781 个顶点、288,000 个三角形），用 32 位索引覆盖完整网格；实时预览和各层展示共用这一网格。球体以 50 cm 半径归一化，WPO 按 0.02 换算。原场景的 mesh/transform 未直接导入。
- UE 的 Z-up 转成网页的 Y-up；相机与切线基于网页网格。
- `CubeRenderTarget` 只有运行时描述、无可导出六面图，因此使用明确的程序化 studio 环境与独立灯光。
- 原 IOR 数值与半球 mask 保留，屏幕空间折射由网页对自身背景的折射射线采样替代。
- 浏览器使用独立显示映射；Unreal 的曝光、后处理、透明排序及完整场景渲染仍有差异。Niagara 水滴、SDF 水帘和 Splash 已作为独立 WebGL 实例化 sprite 加入，保留已恢复的生成参数和材质逻辑；它们不是由 Unreal 的 Niagara 运行时直接执行。
- 2048 纹理按 provenance 缩至 1024；T_WaterColor 的资产级 AdjustHue=43.2° 已按线性 RGB → HSV 流程烘焙，shader 不重复调色。源像素不含 Unreal 的最终 GPU 块压缩损失。
- 基础球体与第一层 WPO 使用灰材质辅助显示；仅第二层用平移棋盘展示 UV 流动，第三层通过中性光照显示细节法线，第四层水色覆盖这些诊断显示。第七层在已有几何起伏、法线、水色、反射与泡沫上展示统一扰动的影响。WPO 从第一层开始参与后续累积效果，第七层也会改变它的纹理采样与起伏分布；单层法线视图保留法线颜色诊断。

## Niagara 与新增特效

源系统 `WaterBallParticle` 包含启用的 `WaterBall`、`Slpash`（原拼写）、`WaterDrop` 和 `WaterCurtain`。球体使用 Mesh Renderer；其余三个使用 Sprite Renderer。水帘另存的 SM_Metaball Mesh Renderer 明确关闭。网页新增的三个 VFX 层按教学顺序加入，不把这个分层次序称作源 Niagara 的时间线。

- **WaterDrop**：请求生成率 30/s，寿命 1.16918087 s，初始尺寸 7 × 7 cm。通过球面采样与 UV.y < 0.5 的删除条件选择出生区域；初速度沿采样 bitangent，速度随机 0–10 cm/s。重力 −200 cm/s²。尺寸随年龄非等比伸展，Alpha 曲线控制消失。原材质使用 T_Bubble 遮罩、T_Sphere_EYE_NORMALS 法线与 IOR 折射。
- **WaterCurtain**：Burst 1，尺寸 196.469208 × 191.065735 cm，Z 偏移 −13.45312 cm；虽然初始化 Lifetime 为 5 s，但源 ParticleState 关闭到期死亡。材质以两层平滑合并的 SDF 生成水流轮廓，切除上部球体区域，并从距离生成高度和法线，再结合独立水帘实例的水色、泡沫与透明度。
- **Splash Sprite**：请求生成率 120/s，寿命 1 s，初始尺寸 50 × 50 cm；同样进行球面 UV 筛选，重力 −350 cm/s²。尺寸、Alpha 和材质 Power 随年龄变化。每颗出生时随机选定 2×2 atlas 的一格，不按年龄播放四帧，也不做帧间混合。

30/s 与 120/s 是 UV 筛选前的请求速率。静态网格 data interface 保存的 PreviewMesh 为 SM_Sphere；网页映射为半径 1 的球面，50 cm 对应 1 world unit。源三角面采样、实际关卡 component override 和随机流未直接导入。网页使用确定性散列、解析 curl 场和固定步长受力积分，使暂停、单层对比和时间回放可重复；这些是 Web 适配，不等同于 Niagara 的随机序列、GPU noise 资源或引擎求解器。源 Curl Strength 20 / Frequency 40 的数值保留，噪声形态仍属于近似。

WaterDrop 和 Splash 虽都写入 DynamicMaterialParameter.x，只有 Splash 材质实际连接它作为 Power；水滴的透明度指数仍为独立 Scalar Parameter 默认 1。Bubble 和 Splash 遮罩按源资产的 sRGB Color sampler 处理，法线纹理线性采样。原 `T_SmokeTile_N` 已提取供核查，但两份活动 VFX 材质均不使用它。

Water Drop & Splash 之后的水滴材质拆解包含七个视图：Bubble 线性遮罩、Normal、Opacity、IOR 权重、屏幕折射、Final，以及 Fresnel 角度参考。两张原始贴图中，T_Bubble 提供透明度灰度，T_Sphere_EYE_NORMALS 提供球面法线方向。原 WaterDrop 的全部节点中没有 Fresnel 分支；参考视图不参与透明度、颜色、法线、IOR 或完整着色。诊断切换保留原水滴最终计算，屏幕折射继续使用网页背景采样适配，不新增材质反射或光照。

该诊断使用固定放大的 1:1 方形 Sprite，保留原始贴图比例；七个视图统一取归一化年龄 0.35 的固定时刻，便于直接比较材质输入、中间结果与最终输出。诊断几何与取样时刻独立于主效果，发射器仍按原生命周期计算尺寸、透明度和运动。屏幕折射与 Final 的棋盘背景便于辨认偏移；Normal、Opacity、IOR 各有原节点截图占位。具体节点、公式和展示边界见 [VFX 材质分析](./source/vfx-materials.md#水滴材质诊断与展示边界)。

SDF 的 Custom 节点数学与参数来自原工程。水帘保留四顶点 sprite，并在四角执行原材质的 mask × WPO；其 SDF 内部不会额外增加网格顶点。为延续网页“所有 UV 都受扰动”的展示要求，两路 WPO 采样同样加入共享偏移；这是与球体一致的网页扩展，源资产没有这段 WPO UV 连线。

Height Map 直接调用生成法线使用的 `curtainHeightFromField`，展示切口前的高度，以固定 0–10 cm 映射到黑白，不按帧改变范围。独立 VFX 预览降低背景亮度以便观察透明边缘。WaterDrop 与 Splash 两张预览仅显示各自发射器；每张预览独立提供拖动旋转、缩放、暂停和重置。水滴七个材质诊断小图、两张原始贴图和节点截图占位继续保留，诊断中的固定方形 Sprite 与发射器预览分别用于观察材质和粒子行为。

WaterDrop 与 Splash 均沿用原始 Unlit 材质：水滴通过球面法线与 IOR 控制背景折射，水花通过图集灰度与粒子 Alpha 控制可见形状。独立预览、主合成与材质诊断共用这些材质分支。

平面导数法线、billboard 的相机基、网页场景颜色折射、程序化环境和透明混合属于宿主渲染适配。加入第九层以后，镜头逐渐拉远并下移展示地面，以容纳下落粒子；这些是展示取景变化，不是源 Niagara 参数。来源说明分别见 [Niagara 分析](./source/niagara-analysis.md)、[VFX 材质分析](./source/vfx-materials.md) 与 [SDF 分析](./source/curtain-analysis.md)。整体视频位继续用于展示实际 Unreal 最终效果。
