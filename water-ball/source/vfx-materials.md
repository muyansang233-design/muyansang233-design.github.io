# WaterDrop 与 Splash：原始材质连接与纹理

来源是 `Content/M_VFX_WaterDrop.uasset`、`M_VFX_WaterDrop_Inst.uasset`、`M_VFX_Splash.uasset` 和 `M_VFX_Splash_Inst.uasset`。使用现有修正过材质输入解析的 UAssetAPI 只读导出，完整原始 JSON 留在 `/tmp/waterball-vfx-raw`；本站的 `vfx-materials.json` 保留归一化节点、输出连接、参数、纹理设置与原文件 SHA-256。两个实例只有使用标记覆盖，没有标量、向量、纹理或静态材质参数覆盖。

## WaterDrop：带法线与折射的 Sprite

材质为 `Unlit + Translucent`，折射方式为 `IndexOfRefraction`。它的外观由灰度气泡纹理、粒子颜色和球面法线构成，原图没有独立的环境反射或灯光高光分支。

| 输出 | 真实节点链 |
| --- | --- |
| Emissive | ParticleColor RGB（节点 7）直接连接 |
| Opacity | T_Bubble（16）→ Power（8，指数参数 9）→ Multiply ParticleColor Alpha（5） |
| Normal | ScaleUVsByCenter（4，缩放参数 10）→ T_Sphere_EYE_NORMALS（17，Normal sampler） |
| Refraction | TexCoord（15）与中心参数（13）→ SphereMask（14）→ Multiply ParticleColor Alpha（6）→ Lerp(1, 1.33)（3） |

默认参数完全继承父材质：

| 参数名 | 值 | 用途 |
| --- | ---: | --- |
| `WaterDropVFX_Alpha_Power` | 1 | 气泡遮罩指数 |
| `Scalar1` | 1.22 | 围绕 UV 中心放大法线图案 |
| `Radius` | 0.45 | 折射区域半径 |
| `Hardness` | 100 | 显式连接的 SphereMask Hardness 输入 |
| `0.5` | 0.5 | 参数名称本身就是 `0.5`，作为 UV 中心 |

对应计算如下。`sampleColor` 表示纹理颜色按 sRGB 解码后的值，`sampleLinear` 表示线性采样。

```glsl
emissive = particleColor.rgb;
opacity = particleColor.a * pow(sampleColor(T_Bubble, uv).r, 1.0);

// ScaleUVsByCenter 是除以 Scale，随后重新偏移到中心。
normalUV = (uv - vec2(0.5)) / 1.22 + vec2(0.5);
normal = decodeNormal(sampleLinear(T_Sphere_EYE_NORMALS, normalUV));

sphereMask = clamp(
    (1.0 - length(uv - vec2(0.5)) / max(0.45, 0.00001))
    / max(1.0 - 100.0, 0.00001), 0.0, 1.0);
ior = mix(1.0, 1.33, particleColor.a * sphereMask);
```

`SphereMask` 的 Hardness 插口被显式连接，因此这里直接使用 100，而不是把节点面板的百分比常量换算成 1。分母被引擎钳到 0.00001，表现为接近硬边的圆形折射区域。法线分支中的 ScaleUVsByCenter 第二个“0–1 mask”输出未连接。

WaterDrop 材质没有 DynamicParameter 节点。Niagara 即使写入动态参数，也不会改变这里的 `WaterDropVFX_Alpha_Power`；它仍是材质标量 1。

### 水滴材质诊断与展示边界

水滴拆解包含 Bubble 线性遮罩、Normal、Opacity、IOR 权重、屏幕折射和 Final 六个视图，并单列 Fresnel 角度参考。它们分别显示材质输入、中间结果或最终合成，用于说明同一张 Sprite 如何得到完整外观，不代表新增的 Unreal 渲染 pass。

| 视图 | 简洁计算说明 | 来源与边界 |
| --- | --- | --- |
| Bubble / 线性遮罩 | 气泡纹理 R 经 sRGB 解码后取幂；指数为 1，显示进入透明度乘法前的线性灰度。 | 原节点 16 → 8；此处尚未乘粒子 Alpha，不能称为最终透明度。 |
| Normal / 法线 | UV 围绕中心除以 1.22 后采样球面法线，将平面上的每个位置赋予不同表面方向。 | 原节点 4 → 17；方向颜色是诊断编码，原材质把解码后的向量送给 Normal。法线不会移动 Sprite 顶点。 |
| Opacity / 透明度 | 线性 Bubble 遮罩乘粒子 Alpha；粒子年龄控制整体淡出。 | 原节点 16 → 8 → 5；使用纹理 R，未使用纹理 Alpha，也未乘 SphereMask。 |
| IOR Weight / 折射权重 | 显示 `粒子 Alpha × SphereMask`，也就是 `(IOR − 1) / 0.33`；黑对应 IOR 1，白对应 1.33。 | 原节点 15、13 → 14 → 6 → 3；独立于气泡透明度纹理，IOR 并非透明度。 |
| Screen Refraction / 屏幕折射 | 法线提供偏移方向，IOR 与 1 的差提供偏移量，对已绘制背景重新采样；暂不加入白色 Emissive。 | 网页对 Unreal 场景折射的宿主适配；原材质只输出 Normal 和 IOR，不包含网页的屏幕采样节点。 |
| Final / 完整材质 | 粒子 RGB 提供 Emissive，气泡纹理与粒子 Alpha 控制透明度，法线与 IOR 影响折射背景。 | 维持当前水滴完整着色；切换诊断不会新增光照、反射或 Fresnel 项。 |
| Fresnel / 角度参考 | 从法线与观察方向的夹角显示正视和掠射位置的差别。 | 仅用于解释角度变化；不参与原 WaterDrop 的 Opacity、Emissive、Normal、IOR 或网页 Final。 |

`M_VFX_WaterDrop` 的全部 15 个表达式（节点 3–17）中没有 Fresnel 节点，也没有接入 Fresnel 的材质函数；唯一活动函数是 `ScaleUVsByCenter`。因此气泡贴图中较亮的边缘不能直接称为该材质计算出的 Fresnel。Fresnel 参考图是新增教学辅助，不应与水球母材质中实际存在的 Fresnel 分支混淆。

原始贴图展示使用 [T_Bubble](../assets/vfx-bubble.png) 与 [T_Sphere_EYE_NORMALS](../assets/vfx-sphere-normal.png)：前者保存灰度气泡形状，后者保存球面方向。贴图缩略图显示源像素；Opacity 诊断显示经过颜色采样和粒子 Alpha 后的数值，Normal 诊断显示经过 UV 缩放与法线解码后的方向，两者都不能直接用原图颜色替代。

Fresnel 参考使用 Schlick 近似：`F0 = ((1.33 − 1) / (1.33 + 1))² ≈ 0.02006`，`F = F0 + (1 − F0) × (1 − max(dot(N, V), 0))⁵`。`N` 来自同一法线图并转换到世界空间，`V` 指向相机。灰度使用固定 `pow(F, 1/2.2)` 显示提亮，便于观察较低反射权重，并限制在原圆形区域内；公式只属于参考视图，不连接到 Final。

诊断使用固定放大的 1:1 方形 Sprite，保持原始贴图比例。七个视图统一取归一化年龄 0.35 的固定时刻，便于比较同一状态下的材质输入、中间结果与最终输出。诊断几何与取样时刻独立于主效果；原 WaterDrop 寿命仍为 1.16918087 秒，发射器继续按原生命周期计算粒子尺寸、运动与透明度。Normal、Opacity、IOR 的节点截图占位用于补入原 Unreal 图；屏幕折射与 Final 使用棋盘背景帮助观察偏移，棋盘属于展示场景。

网页屏幕折射沿用 `screenUV + normalTS.xy × (1, −1) × (ior − 1) × 0.035`。其中 `0.035` 是网页背景采样的展示尺度，不是原材质参数；背景颜色缓冲、显示映射与透明合成也由网页提供。诊断视图用于检查这些中间量，不能据此声称与 Unreal 的完整场景折射逐像素一致。

## Splash：由 Niagara 选择图集格子的 Sprite

材质同为 `Unlit + Translucent`，只有发光颜色与透明度两个连接输出。Normal 和 Refraction 未连接，因此不要额外给它添加 `T_SmokeTile_N` 法线或水滴式折射。

| 输出 | 真实节点链 |
| --- | --- |
| Emissive | ParticleColor RGB（节点 7）直接连接 |
| Opacity | T_SplashAtlas（10）→ Power（8，指数为 DynamicParameter 4 的 X）→ Multiply ParticleColor Alpha（6） |

`DynamicParameter` 的第一个通道名为 `Power`，材质缺省值为 1；运行时由 Niagara 的 `DynamicMaterialParameters.Index0Param1` 提供。生命周期曲线属于 Niagara，由对应的 Niagara 源分析记录。

```glsl
// Renderer：每颗粒子在生成时随机选定一格；不做帧间插值。
atlasUV = (spriteUV + vec2(frame % 2, floor(frame / 2))) / vec2(2.0);

// Material：直接使用 Renderer 提供的 atlasUV。
emissive = particleColor.rgb;
opacity = particleColor.a
    * pow(sampleColor(T_SplashAtlas, atlasUV).r, dynamicParameter0.x);
```

图中存在 `FlipBook` 函数节点 5、`TextureObject` 节点 9 和 2×2 常量节点 3，但它们不连接任何材质输出。实际图集坐标来自 `Slpash` 的 Niagara SpriteRenderer：2 列 × 2 行，`bSubImageBlend=false`，每颗粒子在 Spawn 时随机选择后固定。浏览器不应再在材质中运行第二套 FlipBook，也不应按生命周期顺序循环四帧。

原 PNG 的四格按从上至下、每行从左至右排列；每格为 512×512。将 WebGL UV 方向与图片上传方式统一后再套用公式，避免重复翻转。

## 独立发射器预览

WaterDrop 与 Splash 各有一张独立发射器预览，仅展示对应 emitter 的连续粒子行为。每张预览分别支持拖动旋转、缩放、暂停和重置，操作不改变另一张预览或主合成。水滴的七个材质诊断小图、两张原始贴图及 Normal、Opacity、IOR 节点截图占位继续保留；固定方形 Sprite 只用于前述材质诊断。

两张发射器预览均沿用原始 `Unlit` 材质。WaterDrop 使用原 `T_Sphere_EYE_NORMALS` 提供法线方向并控制背景折射；Splash 保留粒子颜色和图集透明度两个输出。主合成与七个材质诊断视图继续使用同一套计算分支，Fresnel 只属于独立的角度参考。

## 提取后的原始纹理

| 输出文件 | 原始尺寸与格式 | 采样 | 实际用途 |
| --- | --- | --- | --- |
| `../assets/vfx-bubble.png` | 1024²，G8 | sRGB；Clamp；原资产 LODBias=2 | WaterDrop 的灰度透明度遮罩，取 R；没有源 Alpha |
| `../assets/vfx-sphere-normal.png` | 1024²，BGRA8 → RGBA | 线性；Wrap；Normalmap | WaterDrop 切线空间法线，源 Alpha 恒为 255 |
| `../assets/vfx-splash-atlas.png` | 1024²，BGRA8 → RGBA | sRGB；Wrap | Splash 2×2 图集，取 R 做透明度；源 Alpha 恒为 255 |
| `../assets/vfx-smoke-normal.png` | 512²，BGRA8 → RGBA | 线性；Wrap；Normalmap | 额外源纹理，两份材质均未引用；Alpha 范围 0–124 已完整保留 |

Bubble 和 Splash 没有存储 `SRGB` 覆盖，继承 UTexture 的 `true`；两张 Normalmap 显式存储 `SRGB=false`。因此不要把气泡、飞溅遮罩误当成无需 sRGB 解码的数据纹理。PNG 保存完整源尺寸，没有烘焙 Bubble 的 LODBias，也没有额外调色。

所有纹理先解压嵌入的 Oodle 源数据，再还原 `TSCF_UEDELTA` 行差分。1024 宽纹理的差分分段为 32 行，512 宽为 64 行；透明 Alpha 不用于推测分段。验证包含差分重编码逐字节一致、PNG 回读像素一致、颜色范围与资产 `LayerColorInfo` 一致、嵌入缩略图的结构相关性以及实际图像检查。出处和散列值见 `../assets/vfx-provenance.json`。

## 辅助函数证据

原项目是 UE 5.8。本机可读取的 UE 5.3 标准函数作为具名辅助函数的语义核对：

- `Engine/Content/Functions/Engine_MaterialFunctions01/Texturing/ScaleUVsByCenter.uasset`：`UV / scale + 0.5 - 0.5 / scale`，函数节点已独立解析。
- `Engine/Source/Runtime/Engine/Private/Materials/MaterialExpressions.cpp:19080`：SphereMask 显式 Radius/Hardness 分支。
- `Engine/Plugins/FX/Niagara/Shaders/Private/NiagaraSpriteVertexFactory.ush:952`：Sprite SubUV 格子坐标和是否插值。

这些辅助定义用于确认计算方法；原项目资产的连接、值和启用状态仍以 `vfx-materials.json` 为准。
