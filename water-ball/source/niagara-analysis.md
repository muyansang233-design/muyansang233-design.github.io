# WaterBallParticle：Niagara 源码证据

源文件：`Content/WaterBallParticle.uasset`，UE 5.8。完整可复核的数值、曲线和导出编号见同目录 `niagara-analysis.json`。以下 export 编号为 **从 0 开始**；Unreal 正 package index 比它大 1。

## 四个实际 emitter

系统 export 246 的 EmitterHandles 包含 `WaterBall`、`Slpash`、`WaterDrop`、`WaterCurtain`，四者均启用。`Slpash` 是原资产中的拼写，网页可展示为 Splash。

| Emitter | 实际 renderer / 材质 | 生成与尺寸 | 生命周期 |
| --- | --- | --- | --- |
| WaterBall | Mesh；SM_Sphere / M_Water_Inst | Burst 1，时间 0，Burst Loop Count Limit 1 | 初始化 Lifetime 5 s，但 **禁用到期死亡** |
| WaterDrop | Sprite；M_VFX_WaterDrop_Inst | Spawn Rate 30/s；Uniform Size 7 × 7 cm | Lifetime 1.16918087 s |
| WaterCurtain | Sprite；M_WaterCurtain_Inst | Burst 1；**Non-Uniform Size 196.469208 × 191.065735 cm**；Z Offset −13.453120 cm | 初始化 Lifetime 5 s，但 **禁用到期死亡** |
| Slpash | Sprite；M_VFX_Splash_Inst | Spawn Rate 120/s；Uniform Size 50 × 50 cm | Lifetime 1 s |

WaterCurtain 的另一个 Mesh Renderer 使用 SM_Metaball、CameraPosition facing，但其 `bIsEnabled=false`（export 64）。实际 renderer 是 export 239 的 Sprite。保存的 Uniform Size 170 不是当前有效尺寸；InitializeParticle 的 Sprite Size Mode 为 Non-Uniform。WaterDrop 不是 mesh 水滴。

## 水滴与 Splash 的生成逻辑

两者都通过 `StaticMeshLocation` 采样表面及其 UV、bitangent；data interface 显式保存的 `PreviewMesh` 是 SM_Sphere。此处复刻保存的预览配置，未恢复关卡中可能存在的 live component override。`SampledUV` → 取 Y 分量 → 与 0.5 比较 → `KillParticles`：当 UV.y < 0.5 时删除。出生速率 30 / 120 是**筛选前**的请求速率，不能直接视作筛选后的有效生成率。

保留的粒子以 sampled bitangent 为方向，乘出生时随机 0–10 cm/s 的速度。`OffsetAlongNormal` 和额外的 sampled position offset 均关闭。把 V ≥ 0.5 映射到网页的下半球需要采用一致的球体 UV 约定；源 SM_Sphere 的三角形 / UV 拓扑尚未独立导出。

每帧执行 Gravity Force → Curl Noise Force → Solve Forces and Velocity。WaterDrop 重力为 `(0,0,-200)` cm/s²，Splash 为 `(0,0,-350)`；两者 Curl Noise Strength = 20、Frequency = 40、Seed = 11。网页使用确定性的噪声与轨迹替代 Niagara 内部实现，需要标明近似。

## 随年龄变化

- **WaterDrop 尺寸**：Non-Uniform Curve，normalized age 0→1 时，X scale 0→1，Y scale 0→1.5，线性。Alpha 在 age 0.00880952 为 1，到 age 1 为 0，两端切线 0 的 cubic。Rotation Mode 为 Unset，未使用保存的随机角度区间。
- **Splash 尺寸**：Uniform Curve 的三点为 `(0,0)`、`(0.216446355,0.575806797)`、`(1,1)`；cubic 切线分别为 4.178524、1.117920、0.022386。Alpha 从 age 0 的 1 降到 age 0.667146623 的 0，两端切线 0。初始旋转随机 0–360°，旋转速率随机 −20–20°/s。
- **Splash atlas**：renderer 的 SubImageSize = 2 × 2，SubImageBlend=false。SubUV Animation Mode = Random，Evaluation Type = Spawn Only，即**每颗粒子随机选择一个格子并保留**。不是顺序播放四帧。保存的 End Frame 63 没有启用 override，不生效。
- **WaterCurtain**：只有 InitializeParticle + ParticleState，没有 Niagara 颜色或透明度曲线。其材质内部运动由材质图决定。

两种粒子都写入 DynamicMaterialParameter.x：`FloatFromCurve → Lerp(1,4) → Param 1`。曲线键为 `(0.503197908,-0.035294116)`、`(1.002096653,0.917647064)`，线性插值。**Splash 材质使用此值作为 Power**；WaterDrop 材质没有相应的 DynamicParameter 连接，所以此写入不改变 WaterDrop。WaterDrop 的 `WaterDropVFX_Alpha_Power` 是独立材质 Scalar Parameter，默认 1。

## 浏览器复刻边界

按 50 cm = 1 world unit，WaterDrop 初始宽高为 0.14、Splash 为 1、WaterCurtain 为 3.929384 × 3.821315，中心 Y 偏移 −0.269062。三个新增 VFX 都应使用带透明度材质的 sprite / billboard；水滴表面法线来自材质，不能据此称其源模型为实体水滴 mesh。

实际 sprite renderer 的 FacingMode 未显式保存，camera-facing 是继承的 Niagara 默认行为。Niagara 随机序列、curl noise、三角面采样、力积分及 Unreal 的场景光照 / 折射不能由本资产导出直接执行。网页保留已恢复参数、曲线、材质连接关系，对这些引擎行为使用明确标注的近似。分层自动播放是网页的演示控制，不是源 Niagara 的系统时间轴。

## 提取与验证

1. 使用本机 patched UAssetAPI。UE5.8 的 gatherable-text 读取失败，因此只在 `/tmp` 的副本中清零 byte 337 开始的两个 int32（计数和偏移），跳过与渲染无关的文本元数据。**原始 UE 资产和共享解析器没有改动。**
2. 253 个 export 中四个 NiagaraEmitter 容器保留 raw；其余 child script、renderer、curve、system handle、graph node 成功解析。
3. 普通 JSON 序列化漏掉原生 NiagaraVariable 字段，因此自定义 C# 导出 VariableName / VariableOffset / TypeDef，再从 ParameterData 按小端 float/int 恢复参数。
4. Graph pin 的 owner index、GUID、链接目标和当前默认值已核对；枚举显示名称交叉检查本机 UE5.3 Niagara 同路径资源。UE5.8 的枚举选择值来自源资产，跨版本标签一致性仍属于推断。
5. 关键证据：renderer exports 63 / 64 / 238 / 239 / 240；spawn/update 参数 exports 211 / 213 / 214 / 218 / 220 / 223 / 225 / 228 / 230 / 231；曲线 exports 15 / 18 / 21 / 22 / 28 / 38；WaterDrop graph 104–122，Splash graph 73–94。
