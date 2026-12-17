// Niagara teaching stages appended after the original eight material branches.
// Source values: source/niagara-analysis.json, source/curtain-parameters.json,
// and the recovered M_VFX_WaterDrop / M_VFX_Splash material graphs.
// Web motion follows the recovered controls; it does not execute Niagara bytecode.
export const vfxStages = [
  {
    id: 9,
    key: "waterdrop",
    title: "Niagara · Water Drop",
    name: "水滴",
    textures: [
      { name: "T_Bubble", src: "./assets/vfx-bubble.png?v=1", usage: "R 通道作为水滴透明度遮罩" },
      { name: "T_Sphere_EYE_NORMALS", src: "./assets/vfx-sphere-normal.png?v=1", usage: "球面法线，让平面水滴呈现鼓起的体积感" },
    ],
    summary: "从球体下半部持续发射小型 Sprite，用重力拉开轨迹，再以圆形遮罩、球面法线和折射塑造水滴。",
    logic: "发射器以每秒 30 个的速率从 SM_Sphere 表面采样位置，并剔除 UV.y 小于 0.5 的粒子，留下球体下半部。初速度沿采样表面的副切线随机取 0–10 cm/s，之后叠加向下 200 cm/s² 的重力与 Curl Noise，让水滴一边下落一边产生局部摆动。单个水滴存活约 1.169 秒，基础 Sprite 尺寸为 7 cm；随归一化年龄增长，宽度从 0 放大到 1 倍，高度从 0 放大到 1.5 倍，逐渐形成细长轮廓。网页按这些数值重建运动，随机流、噪声场和表面采样属于浏览器适配。\n\n材质先读取 T_Bubble 的 R 通道，经过透明度幂参数后乘粒子 Alpha，决定水滴哪些位置可见。粒子 Alpha 从生命周期开始附近的 1 平滑减到 0，使水滴消失。另一条支路以 UV 中心为基准缩放采样坐标，读取球面法线，让朝向相机的平面显示出弧面反光；以粒子 Alpha 和圆形范围遮罩控制折射率在 1 与 1.33 之间变化。水滴的体积感来自这套法线与折射，实际渲染器仍是 Sprite。",
    formula: "spawnRate = 30/s; lifetime = 1.16918087s; spriteSize = 7cm\nscale(age) = vec2(age, 1.5 * age)\nparticleAlpha = 1 − smoothstep(0.00880952, 1, age)\nopacity = particleAlpha × pow(T_Bubble(uv).r, 1)\nnormalUV = (uv − 0.5) / 1.22 + 0.5\nIOR = mix(1, 1.33, particleAlpha × SphereMask(uv, 0.5, 0.45, 100))",
    nodes: [
      { label: "Sphere Surface → Lower Hemisphere", type: "input" },
      { label: "Spawn Rate → Lifetime → Velocity", type: "operation" },
      { label: "Gravity + Curl Noise → Age Scale / Alpha", type: "operation" },
      { label: "Bubble Mask + Sphere Normal + Refraction", type: "operation" },
      { label: "Water Drop · Sprite Renderer", type: "output" },
    ],
    parameters: ["SpawnRate", "Lifetime", "SpriteSize", "Gravity", "CurlNoiseForce", "WaterDropVFX_Alpha_Power", "Scalar1", "Radius", "Hardness"],
  },
  {
    id: 10,
    key: "curtain",
    title: "Niagara · Water Curtain SDF",
    name: "水帘 · SDF",
    textures: [],
    summary: "用两层会下落、摆动和融合的距离场生成水帘，在球体下方形成连续水片与分离水滴。",
    logic: "原 Custom 节点从 UV 与时间生成两层不同密度的距离场，不读取纹理。格子的固定哈希决定圆心相位，时间驱动下落、横摆和局部运动；径向包络控制大小，纵向拉伸形成水滴。相邻圆点与两层网格经过平滑合并，得到不断融合、分离的水帘轮廓。距离在边界附近平滑过渡并反相为内部可见的遮罩，再乘反相 SphereMask，为上部水球留出圆形切口。\n\nHeight Map 由同一个距离场直接生成：取内部负距离的相反数，外部置零，再计算 pow(max(−d, 0), 0.2) × 10；它展示切口前的鼓起高度，并非额外导入的贴图。高度变化经 HeightToNormalSmooth 生成法线，网页以片段导数和实际 Sprite 尺寸构建平面参考。水帘实例启用 UseCurtainMask，将轮廓遮罩接入材质输出；最终法线、水色、泡沫、透明度、折射和位移复用前八层的基础水材质。本层对照 SDF 材质与派生高度图，说明轮廓如何形成表面。",
    formula: "p = (uv × 2 − 1) × UVScale\nd = smoothUnion(gridSDF₁(p,t), gridSDF₂(p,t), Grid2Merge)\nsdfMask = 1 − smoothstep(EdgeMin × abs(BorderWidth), EdgeMax × abs(BorderWidth), d)\nmask = saturate(sdfMask × (1 − SphereMask(uv + vec2(0, Up), vec2(0.5), Radius, Hardness)))\nheight = pow(max(−d, 0), 0.2) × 10\nnormal = HeightToNormalSmooth(height)",
    nodes: [
      { label: "UV + Time → Two Independent Grids", type: "input" },
      { label: "Cell Hash → Falling / Sway / Stretch", type: "operation" },
      { label: "Envelope Radius → Smooth Union → SDF", type: "operation" },
      { label: "OneMinus Mask × Central Cutout / Height Normal", type: "operation" },
      { label: "Water Curtain · Sprite Renderer", type: "output" },
    ],
    parameters: ["UseCurtainMask", "UVScale", "TimeSpeed", "Grid1Scale", "Grid2Scale", "Grid2Merge", "BorderWidth", "Up", "Radius", "Hardness", "WaterHeight_Power", "WaterHeight_Scalar"],
  },
  {
    id: 11,
    key: "splash",
    title: "Niagara · Splash Sprite",
    name: "Sprite 水花",
    textures: [
      { name: "T_SplashAtlas", src: "./assets/vfx-splash-atlas.png?v=1", usage: "2 × 2 水花图集；R 通道控制可见形状" },
    ],
    summary: "用高频发射的水花卡片补充破碎边缘，通过随机图集形状、年龄缩放和透明度变化形成扩散后消散的水花。",
    logic: "水花同样从球体下半部发射，速率提高到每秒 120 个，单个粒子存活 1 秒，基础 Sprite 尺寸为 50 cm。粒子继承表面副切线方向的随机初速度，再受向下 350 cm/s² 的重力和 Curl Noise 影响。年龄驱动缩放曲线：出生时大小为 0，在约 0.216 的归一化年龄达到约 0.576 倍，再逐渐长到 1 倍；透明度则在约前 0.667 段生命周期内平滑降到 0，因此主要看到的是水花迅速展开、随后消散的阶段。浏览器按恢复的控制值重建轨迹，不运行 Unreal 的 Niagara 模拟器。\n\nNiagara Sprite Renderer 将 T_SplashAtlas 视为 2 × 2 图集，在每个粒子出生时随机选择一格，并在该粒子的生命周期内保持不变；原设置关闭了相邻帧插值，也没有逐帧播放。材质读取所选帧的 R 通道，用名为 Power 的动态参数调整明暗分布；该参数由曲线驱动的 1–4 插值生成，随着曲线增大，较暗区域会进一步收缩。结果再乘粒子 Alpha，得到水花遮罩；可见颜色来自 Particle Color。这个材质没有连接法线和折射分支，水花的破碎形状主要由图集本身提供。原图里另有一个断开的 FlipBook 节点，它不参与最终输出，实际图集坐标由 Niagara 渲染器提供。",
    formula: "spawnRate = 120/s; lifetime = 1s; spriteSize = 50cm\nsizeScale = curve((0,0), (0.216446,0.575807), (1,1))\nparticleAlpha = 1 − smoothstep(0, 0.6671466, age)\nframeCell = randomQuadrantAtSpawn (fixed per particle)\natlasUV = (spriteUV + frameCell) / vec2(2)\nopacity = particleAlpha × pow(T_SplashAtlas(atlasUV).r, Power)\nemissive = ParticleColor.rgb",
    nodes: [
      { label: "Lower Hemisphere → Spawn 120/s", type: "input" },
      { label: "Gravity + Curl Noise → Age Scale / Fade", type: "operation" },
      { label: "Sprite Renderer · 2 × 2 SubImage", type: "operation" },
      { label: "Atlas R → Power × Particle Alpha", type: "operation" },
      { label: "Splash · Sprite Renderer", type: "output" },
    ],
    parameters: ["SpawnRate", "Lifetime", "SpriteSize", "Gravity", "CurlNoiseForce", "ScaleSpriteSize", "SubImageSize", "SubImageIndex", "Power", "ParticleColor"],
  },
];
