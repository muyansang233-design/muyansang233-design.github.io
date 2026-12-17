# Water Curtain / SDF

`M_WaterCurtain_Inst.uasset` 的父级是 `M_Water_Inst`，后者继承 `M_Water`。水帘实例显式将 `UseCurtainMask` 设为 `true`；水球原实例没有这个覆盖。此次水帘演示使用水帘实例自己的数值，并保留父实例继承关系。完整参数、默认值、实例覆盖、节点 ID 与资产校验值见 [curtain-parameters.json](./curtain-parameters.json)。原 `.uasset` 未被修改。完整的有效水材质参数另存为 [curtain-water-parameters.json](./curtain-water-parameters.json)，可直接生成网页着色器常量。与水球相比，水帘改变了水体与泡沫的 V 速度、高光强度、顶点位移参数和水色色值，其他活动水材质参数继续继承父实例。

## 两层流动距离场

Custom 节点 74 从节点 323 读取原始 UV，从节点 339 读取时间。UV 先以中心为原点映射到正负坐标，再乘 `UVScale = 1.015957`。两层网格分别以 `16.576` 和 `14.688` 的密度重复，各自有时间倍率、下落速度、整层横向摆动和局部圆心运动。

每个格子的整数坐标通过原代码的 `sin(dot(cell, vec2(127.1, 311.7)))` 哈希生成固定相位。时间驱动圆心围绕该格子小幅运动；可选纵向拉伸把圆形距离变为细长水滴。第一层最大拉伸 `1.4776`，第二层 `1.2`。为了不漏掉伸长后越过格子的水滴，搜索范围保留原来的横向 3 格、纵向 7 格；未拉伸时使用 3 × 3 邻域。

圆点半径由一个带纵向缩放、偏移和缓慢上下摆动的径向包络控制，再减去 `Shrink`。包络边缘外的半径可以为负，使水滴自然消失。格内圆点使用平滑最小值合并，两层之间再以 `Grid2Merge = 0.02032` 平滑合并，形成会接近、连成片、再分开的水流轮廓。`CenterEnabled = 0`，因此旧版中心圆功能在此实例中不参与计算。

## 从距离变成透明遮罩

原始 SDF 的内部为负、外部为正。Custom 输出先在 `EdgeMin × BorderWidth` 与 `EdgeMax × BorderWidth` 之间平滑过渡；本实例阈值约为 `−0.01352` 和 `+0.01352`。内部色仍为黑，外部色仍为白。图中的 OneMinus 节点 180 将结果反相，Saturate 节点 200 将其限制到 0–1，得到内部可见、外部透明的水帘。

后续图还有一个必须保留的球体让位区域：UV 加上 `(0, Up)` 后，计算以 `(0.5, 0.5)` 为中心的 SphereMask。水帘实例的 `Up = 0.224`、`Radius = 0.381904`、`Hardness = 0.9`，所以切口中心在 UV `(0.5, 0.276)`。该遮罩被反相，并乘到水帘遮罩上，给上部水球留下空间。SphereMask 采用 Unreal 的线性半径/硬度衰减公式；这里没有擅自用另一层 smoothstep 替代它。

`curtainSdfMask` 表示切口之前的 SDF 遮罩，适合单独解释 SDF；`curtainMask` 包括球体让位区域，对应图中的 WaterCurtainMask。最终材质还会将它乘到原有水材质的透明度分支上，不能将此遮罩本身误称为完整的最终水材质。

## 从 SDF 生成法线

图中将负的 SDF 取反、去掉外部区域，再做 `WaterHeight_Power = 0.2` 的幂运算与 `WaterHeight_Scalar = 10` 的缩放，得到水帘内部鼓起的高度。这个高度送入 `HeightToNormalSmooth`，随后从世界空间变换到切线空间，再与水面纹理法线通过 `BlendAngleCorrectedNormals` 组合。

网页 Height Map 诊断视图直接显示这份同一高度，即 `pow(max(-SDF, 0), 0.2) × 10`，并采用固定的线性灰度尺：黑色为 **0 cm**，白色为 **10 cm**，高于 10 cm 的显示值截为白色。没有逐帧自动归一化，也没有使用透明度遮罩代替高度；因此该视图保留球体让位切口之前的高度信息。显示映射只影响 `uCurtainView = 3`，不改变法线输入或最终材质的计算。

网页片段着色器保留相同高度计算。为避免额外运行多次网格搜索，利用相邻片段的导数计算虚拟抬高表面的法线，而非逐像素重新采样四次距离场。实现对齐本机 UE 5.3 的 `HeightToNormalSmooth` 资产所记录的“抬高表面叉积法线 − 原始表面叉积法线 + 顶点法线”流程。原项目来自 UE 5.8，而其引擎内置函数资产未包含在项目中，因此不能将本机 5.3 函数视为已核实的 5.8 二进制。

自包含函数 `curtainNormal(uv, time)` 使用 100 × 100 cm 的平面作为 UV 参考面；这属于网页展示的几何尺度，未声称来自 Niagara。Niagara 后续解析确认水帘使用 Non-Uniform Sprite 尺寸 `196.4692 × 191.0657 cm`；渲染器应在包含着色器前定义 `CURTAIN_PLANE_SIZE_CM` 为该尺寸。另一个保存的 Uniform 数值 `170 cm` 不属于当前启用的尺寸模式。它返回切线空间法线，需要由渲染器的切线基转换，并与原水材质法线组合。真实 UE 世界坐标、曲面几何、纹理法线、环境反射和透明排序仍由宿主渲染器负责。

## 渲染接口

```glsl
float d = curtainField(uv, time);
float mask = curtainMaskFromField(uv, d);
vec3 tangentNormal = curtainNormalFromField(uv, d);
```

`curtainField` 返回原始带符号场。上面的组合只求值一次两层场，适合实时演示。独立 `curtainMask(uv,time)` 和 `curtainNormal(uv,time)` 接口也可使用。法线函数含 `dFdx` / `dFdy`，仅供片段着色器调用；应在 `discard` 前计算，以保留相邻片段导数。UV 的 V 方向向下增大时，正 `FallSpeed` 显示为向下流动。

SDF 使用原始 UV，与节点 323 一致；共享水材质的纹理扰动是另一条分支。给整个水帘额外扭曲 UV 会改变原始节点逻辑，若展示时加入这种变化，需要单独标注。

## 来源与署名

- 源代码：[water-curtain-original.hlsl](./water-curtain-original.hlsl)，来自 `M_Water` Custom 节点 74。
- 原代码署名：**Jan Mroz (jaszunio15)**，许可 **[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)**。
- 原项目在 2026-10-16 加入独立双层控制与参数。
- 本网页于 2026-10-29 将 HLSL 改写为 GLSL，应用水帘实例参数、恢复后续切口遮罩，并为平面预览适配法线导数。GLSL 与本文保留原作者和许可信息。
