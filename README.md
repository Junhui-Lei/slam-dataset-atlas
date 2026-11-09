# SLAM Dataset Atlas · SLAM 数据集导航

面向刚入门的同学整理的公开 SLAM / 里程计数据集介绍。目录从研究问题出发：先说明每个方向在研究什么，再给出能回答这个问题的数据集，以及这些数据集的轨迹真值能说明什么、不能说明什么。

*An introductory guide to public SLAM and odometry datasets, organized by research question. This repository only links to the official sources; it does not host any dataset files.*

**👉 交互式页面：** 启用 GitHub Pages 后打开 `https://<你的用户名>.github.io/slam-dataset-atlas/`，也可以直接下载 [`index.html`](index.html) 离线打开。

页面支持按平台、环境、传感器、真值来源和研究问题筛选，提供模态矩阵、时间线、并排对比、演示模式（快捷键 `P`）和打印讲义。下面是同一份内容的文字版。

> 共 53 个数据集 / 版本，12 个研究问题，资料更新于 2026-11-09。★ 表示近年（2024–2026）至少两篇不同方法的算法论文实际用过；评测列：🟢 可直接评测　🟡 需按说明处理　🔴 无可用 GT / 待核，后面是真值自由度、覆盖范围和上手难度。

## 目录

- [按研究问题](#按研究问题)
- [视觉与视觉惯性](#视觉与视觉惯性)
- [RGB-D 与合成数据](#rgb-d-与合成数据)
- [事件相机](#事件相机)
- [LiDAR 与多源融合](#lidar-与多源融合)
- [毫米波雷达](#毫米波雷达)
- [GNSS 与城市导航](#gnss-与城市导航)
- [评测前先检查这几件事](#评测前先检查这几件事)
- [说明](#说明)

## 按研究问题

### 01. 几何退化：长廊、隧道、楼梯、单平面

激光配准依赖场景几何约束。长廊缺少沿走向的约束，单平面缺少平移约束，算法会在某些方向上"打滑"。核心问题是：怎样检测退化方向，以及何时、以多大权重引入相机、IMU或其他传感器。

- **可以追问：** 退化如何量化？只在退化方向上补约束是否够用？
- **建议先看：** [GEODE](https://thisparticle.github.io/geode/) ★，场景类型（楼梯、隧道、水面、越野）标得清楚，且有多种LiDAR可做对照。
- **相关数据集：** [GEODE](https://thisparticle.github.io/geode/) ★、[Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[SubT-MRS](https://superodometry.com/datasets)、[FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2)、[R3LIVE](https://github.com/ziv-lin/r3live_dataset)、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[M2DGR](https://sjtu-visys.github.io/M2DGR/) ★、[BotanicGarden](https://github.com/robot-pesg/BotanicGarden)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)

### 02. 长期变化、跨季节与多会话

同一地点在不同季节、天气、施工阶段下外观与结构都会变化。研究地图能否复用、重定位是否稳定、多次采集的地图如何合并。

- **可以追问：** 旧地图在多长时间后失效？哪些特征最稳定？
- **建议先看：** [NCLT](https://robots.engin.umich.edu/nclt/index.html)，27次会话跨一年以上，资料齐全，是长期SLAM的经典起点。
- **相关数据集：** [NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/)、[Boreas](https://www.boreas.utias.utoronto.ca/) ★、[UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/)、[MulRan](https://sites.google.com/view/mulran-pr) ★、[HeLiPR](https://sites.google.com/view/heliprdataset)、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[MCD](https://mcdviral.github.io/)

### 03. 视觉与激光失效时的替代模态：毫米波雷达、热红外

雨雪、烟尘、黑暗会让相机和激光同时变差。毫米波雷达穿透性好但噪声大、分辨率低；热红外不依赖可见光。核心是如何从这些"脏"数据里提取可靠运动约束。

- **可以追问：** 雷达噪声如何建模？多普勒速度能否直接约束自车运动？
- **建议先看：** [Boreas](https://www.boreas.utias.utoronto.ca/) ★，有官方里程计榜单和开发工具，参考轨迹质量较好，四季天气齐全。
- **相关数据集：** [Boreas](https://www.boreas.utias.utoronto.ca/) ★、[Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) ★、[MulRan](https://sites.google.com/view/mulran-pr) ★、[ColoRadar](https://arpg.colorado.edu/coloradar/)、[ColoRadar+](https://arpg.colorado.edu/coloradarplus/)、[View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/)、[OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision)、[M2DGR](https://sjtu-visys.github.io/M2DGR/) ★、[SubT-MRS](https://superodometry.com/datasets)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)

### 04. 高速剧烈运动与高动态范围：事件相机

普通相机在快速运动下会模糊，在强光暗光交替时会过曝或欠曝。事件相机只记录亮度变化，延迟低、动态范围大，但数据形式和传统图像完全不同。

- **可以追问：** 事件流如何与IMU紧耦合？什么时候事件比帧更有优势？
- **建议先看：** [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html)，规模小、格式简单，有动捕真值，适合先熟悉事件数据。
- **相关数据集：** [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html)、[TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset)、[UZH-FPV](https://fpv.ifi.uzh.ch/)、[MVSEC](https://daniilidis-group.github.io/mvsec/)、[DSEC](https://dsec.ifi.uzh.ch/)、[VECtor](https://star-datasets.github.io/vector/)

### 05. GNSS拒止与城市峡谷：卫星定位如何与局部里程计融合

高楼之间卫星信号被遮挡和反射（多径），定位会跳变；隧道里则完全没有信号。研究如何利用原始卫星观测与里程计紧耦合，以及信号恢复后如何消除累积误差。

- **可以追问：** 怎样识别并剔除多径观测？紧耦合比松耦合好多少？
- **建议先看：** [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset)，提供原始RINEX观测和独立的GNSS/INS参考，是GNSS融合方向的常用数据。
- **相关数据集：** [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset)、[UrbanLoco](https://github.com/weisongwen/UrbanLoco)、[Complex Urban](https://sites.google.com/view/complex-urban-dataset)、[MARS-LVIG](https://mars.hku.hk/dataset.html) ★、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)、[IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)

### 06. 跨平台与异构传感器泛化

同一算法换到手持、四足、车载、无人机上，运动特性和传感器配置都会变。研究能否用一套参数跑通，以及不同LiDAR（旋转、非重复扫描、FMCW）之间的差异。

- **可以追问：** 哪些参数必须随平台调？算法对LiDAR扫描模式有多敏感？
- **建议先看：** [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/)，同一套传感器装在四类平台上，最适合做受控的跨平台对比。
- **相关数据集：** [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/)、[FusionPortable 2022](https://fusionportable.github.io/dataset/fusionportable/)、[GEODE](https://thisparticle.github.io/geode/) ★、[HeLiPR](https://sites.google.com/view/heliprdataset)、[SubT-MRS](https://superodometry.com/datasets)、[MCD](https://mcdviral.github.io/)、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[MVSEC](https://daniilidis-group.github.io/mvsec/)

### 07. 非常规辅助传感器：气压、水压、UWB、轮速与磁力计

这些传感器单独都不能定位，但能提供某一维度的稳定约束：气压/水压约束高度，UWB提供到锚点的距离，轮速约束平面速度。研究它们在主传感器退化时能补上多少。

- **可以追问：** 辅助测量的误差（如气压漂移）怎样在线估计？
- **建议先看：** [ADVIO](https://github.com/AaltoVision/ADVIO)，目录中带气压计的数据很少（气压/水压只有ADVIO与AQUALOC），ADVIO还覆盖多楼层与电梯。
- **相关数据集：** [ADVIO](https://github.com/AaltoVision/ADVIO)、[AQUALOC](https://www.lirmm.fr/aqualoc/)、[NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★、[MCD](https://mcdviral.github.io/)、[Complex Urban](https://sites.google.com/view/complex-urban-dataset)、[NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Boreas](https://www.boreas.utias.utoronto.ca/) ★、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)

### 08. 低成本与消费级传感器：手机、行人、AR

手机相机多为卷帘快门，IMU噪声大，人走路的运动模式也不同于机器人。研究低成本条件下VIO的精度与稳定性。

- **可以追问：** 卷帘快门和时间偏差如何在线标定？
- **建议先看：** [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset)，硬件同步、光度标定齐全，是VIO入门后过渡到真实手持数据的好选择。
- **相关数据集：** [ADVIO](https://github.com/AaltoVision/ADVIO)、[TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset)、[PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/)、[Hilti–Trimble–Oxford 2026](https://hilti-challenge.com/dataset-2026)、[ScanNet](http://www.scan-net.org) ★

### 09. 学习式视觉里程计与零样本泛化

深度学习方法常在合成数据上训练、在真实数据上测试。研究模型能否在没见过的场景、相机和运动模式下保持精度。

- **可以追问：** 仿真到真实的差距主要来自哪里？需要多少真实数据微调？
- **建议先看：** [TartanAir](https://theairlab.org/tartanair-dataset/)，场景、天气、光照和运动模式极丰富，是学习式VO最常用的训练数据。
- **相关数据集：** [TartanAir](https://theairlab.org/tartanair-dataset/)、[KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php) ★、[KITTI-360](https://www.cvlibs.net/datasets/kitti-360/)、[EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★、[TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★、[TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset)

### 10. 稠密重建与神经表示SLAM（NeRF / 3DGS）

这一方向同时关心跟踪精度和地图质量。合成数据给出完美真值，真实数据则暴露传感器噪声和位姿误差。

- **可以追问：** 地图表示如何反过来帮助跟踪？在大场景下能否扩展？
- **建议先看：** [Replica](https://github.com/facebookresearch/Replica-Dataset) ★，神经SLAM论文几乎都会报告，便于和已有工作直接对比。
- **相关数据集：** [Replica](https://github.com/facebookresearch/Replica-Dataset) ★、[ScanNet](http://www.scan-net.org) ★、[TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★、[ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html)

### 11. 无人机与空中视角

无人机运动自由度高，振动大；高空下视时特征远且分布在近似平面上，LiDAR和视觉都容易退化。

- **可以追问：** 高空下视时尺度与旋转如何保持可观？
- **建议先看：** [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★，VIO最经典的入门数据，几乎所有开源VIO都提供了现成配置。
- **相关数据集：** [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★、[UZH-FPV](https://fpv.ifi.uzh.ch/)、[NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★、[MARS-LVIG](https://mars.hku.hk/dataset.html) ★、[MVSEC](https://daniilidis-group.github.io/mvsec/)

### 12. 评测本身是否可信（元问题）

"跑出一个ATE数字"之前要先问：参考轨迹是怎么来的？覆盖了多少？是否和被评算法用了同一份数据？不同数据集的真值质量差异可能比算法差异还大。

- **可以追问：** 参考误差有多大？指标对对齐方式和评测区间有多敏感？
- **建议先看：** [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★，官方教程把"只有位置、需补偿杆臂"讲得很清楚，适合理解评测细节。
- **相关数据集：** [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★、[Hilti 2021](https://hilti-challenge.com/dataset-2021)、[Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Newer College](https://ori-drs.github.io/newer-college-dataset/) ★、[MCD](https://mcdviral.github.io/)、[TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset)、[FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2)、[DSEC](https://dsec.ifi.uzh.ch/)、[View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)、[IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)

## 视觉与视觉惯性

| 数据集 | 年份 | 平台 / 场景 | 传感器 | 轨迹参考 | 评测 · 起步 |
|---|---|---|---|---|---|
| [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★ | 2016 | 微型多旋翼无人机<br>室内机器大厅与动捕房间 | 双目灰度相机＋IMU | 公开对齐轨迹；Vicon为6DoF，Leica原测量为3D位置 | 🟢 6DoF · 全程<br>入门 |
| [TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset) | 2016 | 手持相机<br>室内外手持探索 | 单目灰度相机；光度标定 | 首尾参考段评累计漂移，无全程GT；须关闭回环 | 🟡 相对·端点 · 仅首尾段<br>入门 |
| [PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/) | 2017 | 手持多传感器架<br>室内外切换与光照变化 | 多路彩色/灰度相机＋3套IMU | 公开AprilTag定位位姿，约10cm位置精度 | 🟡 6DoF · 全程<br>进阶 |
| [ADVIO](https://github.com/AaltoVision/ADVIO) | 2018 | 行人手持手机架<br>商场、地铁、多楼层与电梯 | RGB＋IMU/磁力计＋气压计 | 公开100Hz位姿；由IMU与人工位置固定点计算 | 🟡 6DoF · 全程<br>进阶 |
| [AQUALOC](https://www.lirmm.fr/aqualoc/) | 2018 | 遥控水下ROV<br>港口与深水考古 | 灰度相机、IMU/磁力计、压力/深度、传感器温度 | COLMAP离线参考并以深度定尺度；非外部GT且只覆盖抽样帧。 | 🟡 6DoF · 部分序列<br>挑战 |
| [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset) | 2018 | 人工携带传感器架<br>房间、走廊、校园与滑道 | 双目灰度鱼眼＋IMU | room有全程120Hz动捕；其他类主要为首尾段 | 🟢 6DoF · 仅首尾段<br>入门 |
| [Hilti–Trimble–Oxford 2026](https://hilti-challenge.com/dataset-2026) | 2026 | 便携采集装置<br>施工现场、弱纹理、暗光与快运动 | 前后鱼眼/360°图像＋IMU；平面图先验 | 工业LIO离线参考轨迹；非独立测绘GT | 🟡 6DoF · 全程<br>进阶 |

## RGB-D 与合成数据

| 数据集 | 年份 | 平台 / 场景 | 传感器 | 轨迹参考 | 评测 · 起步 |
|---|---|---|---|---|---|
| [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★ | 2011 | 手持Kinect；后续含Pioneer机器人<br>办公室；后续含移动机器人序列 | Kinect RGB-D＋加速度（非六轴IMU） | 外部100Hz动捕相机位姿；有效覆盖依序列 | 🟢 6DoF · 全程<br>入门 |
| [ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html) | 2014 | 仿真手持相机<br>合成室内客厅与办公室 | 合成RGB与深度 | 公开逐帧仿真6DoF位姿；客厅另有表面GT | 🟢 6DoF · 全程<br>入门 |
| [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html) | 2017 | 手持/滑台/仿真<br>手持、线性滑台及仿真 | 单目事件＋灰度帧＋IMU；另有仿真 | 手持序列公开6DoF动捕；滑台与合成另列 | 🟢 6DoF · 部分序列<br>进阶 |
| [ScanNet](http://www.scan-net.org) ★ | 2017 | 手持iPad＋深度传感器<br>真实室内房间与公寓 | RGB＋深度（消费级） | BundleFusion重建位姿；非独立GT | 🟡 6DoF · 全程<br>进阶 |
| [Replica](https://github.com/facebookresearch/Replica-Dataset) ★ | 2019 | 仿真相机<br>合成室内办公室与公寓 | 渲染RGB＋深度 | 渲染轨迹即真值；另可评重建 | 🟢 6DoF · 全程<br>入门 |
| [TartanAir](https://theairlab.org/tartanair-dataset/) | 2020 | 虚拟移动双目相机<br>多环境、天气、光照与动态物体 | 合成双目RGB/深度/语义/光流 | 公开训练轨迹仿真6DoF相机位姿；测试依挑战协议 | 🟢 6DoF · 全程<br>入门 |

## 事件相机

| 数据集 | 年份 | 平台 / 场景 | 传感器 | 轨迹参考 | 评测 · 起步 |
|---|---|---|---|---|---|
| [MVSEC](https://daniilidis-group.github.io/mvsec/) | 2018 | 汽车/摩托/六旋翼/手持<br>驾车、飞行与手持序列 | 双目事件/灰度＋IMU；部分LiDAR/GPS | 飞行动捕；其他部分为融合轨迹；方法与可用性随序列变化 | 🟡 6DoF · 部分序列<br>挑战 |
| [UZH-FPV](https://fpv.ifi.uzh.ch/) | 2019 | FPV竞速四旋翼<br>高速竞速、剧烈旋转与近景 | 双目灰度＋事件/灰度＋IMU；附FPV视频 | 部分公开，部分竞赛隐藏；激光位置经离线优化；2022更新 | 🟢 6DoF · 部分序列<br>挑战 |
| [DSEC](https://dsec.ifi.uzh.ch/) | 2021 | 道路驾驶汽车<br>道路驾驶与事件视觉 | 双目事件/彩色＋LiDAR＋IMU（后两者2022补发） | 官方无相机轨迹GT；特定序列有第三方托管LIO参考 | 🔴 无 · 无<br>挑战 |
| [TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset) | 2021 | 手持/头戴传感器架<br>快运动、弱光与高动态范围 | 双目事件＋双目灰度＋IMU | 公开120Hz动捕，通常覆盖首尾段 | 🟢 6DoF · 仅首尾段<br>挑战 |
| [VECtor](https://star-datasets.github.io/vector/) | 2022 | 手持/轮式三脚架/头盔<br>室内小空间与长轨迹 | 双目事件/灰度＋IMU；深度或LiDAR依规模 | 小尺度动捕；大尺度LiDAR对FARO地图配准 | 🟢 6DoF · 全程<br>挑战 |

## LiDAR 与多源融合

| 数据集 | 年份 | 平台 / 场景 | 传感器 | 轨迹参考 | 评测 · 起步 |
|---|---|---|---|---|---|
| [KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php) ★ | 2012 | 道路车辆<br>城市道路 | 双目灰度/彩色＋LiDAR | 00–10开放轨迹；11–21隐藏GT | 🟢 6DoF · 全程<br>入门 |
| [NCLT](https://robots.engin.umich.edu/nclt/index.html) | 2016 | Segway地面机器人<br>校园室内外与长期重复路线 | 全景相机、3D/2D激光、IMU、轮速、GNSS | RTK＋激光配准SLAM；节点间由里程计插值，参考与输入同源 | 🟡 6DoF · 全程<br>进阶 |
| [Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/) | 2016 | Nissan LEAF车载<br>牛津城市道路与长期变化 | 六相机、2D/3D激光、GNSS/INS | 原导航解；2020增补后处理RTK参考。官方现暂停分发。 | 🟡 6DoF · 部分序列<br>进阶 |
| [Complex Urban](https://sites.google.com/view/complex-urban-dataset) | 2017 | Toyota Prius道路车<br>城市峡谷、住宅区与道路 | 多LiDAR＋双目（扩展）＋IMU/FOG＋GNSS＋轮速＋高度计 | VRS-GPS可筛选固定解做位置参考；100Hz算法baseline不作GT | 🟡 3DoF位置 · 部分序列<br>进阶 |
| [KITTI-360](https://www.cvlibs.net/datasets/kitti-360/) | 2020 | 道路采集车<br>郊区城市道路，360°视场 | 双目＋双鱼眼、64线＋推扫激光、OXTS GPS/IMU | OXTS＋激光＋图像联合优化的位姿；与输入同源 | 🟡 6DoF · 全程<br>进阶 |
| [Newer College](https://ori-drs.github.io/newer-college-dataset/) ★ | 2020 | 手持传感器架<br>校园室内外与快速摆动 | 激光、双目/四相机、多IMU | 外部测绘地图＋机载激光ICP生成6DoF，输入同源 | 🟡 6DoF · 全程<br>入门 |
| [Hilti 2021](https://hilti-challenge.com/dataset-2021) | 2021 | 手持测量杆<br>施工场地、办公室与实验室 | 双激光、五相机、多IMU | 多数为全站仪稀疏位置；两条序列为OptiTrack 6DoF | 🟡 3DoF位置 · 稀疏点位<br>进阶 |
| [M2DGR](https://sjtu-visys.github.io/M2DGR/) ★ | 2021 | 轮式地面机器人<br>黑暗、电梯与室内外切换 | 激光、多相机、热红外、事件、IMU、GNSS | 按序列为RTK/INS、Vicon或Leica棱镜；覆盖不同 | 🟢 6DoF · 部分序列<br>进阶 |
| [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★ | 2021 | 多旋翼无人机<br>无人机室内外飞行 | 双激光、双目、多IMU、UWB | Leica棱镜3D位置，无姿态；需补偿约0.4m杆臂 | 🟢 3DoF位置 · 全程<br>进阶 |
| [FusionPortable 2022](https://fusionportable.github.io/dataset/fusionportable/) | 2022 | 手持 / 四足 / Apollo车辆<br>动捕房间、校园、走廊与扶梯 | 128线LiDAR＋双目彩色/事件＋IMU＋RTK-GPS | MCR动捕6DoF；其余NDT地图定位或RTK＋LIO-SAM参考 | 🟡 6DoF · 部分序列<br>进阶 |
| [Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★ | 2022 | 手持Phasma<br>施工场地与地下空间 | PandarXT-32、五相机、IMU | 主挑战稀疏位置；exp14/16/18另有较密6DoF | 🟡 3DoF位置 · 稀疏点位<br>进阶 |
| [R3LIVE](https://github.com/ziv-lin/r3live_dataset) | 2022 | 手持传感器架<br>单平面、弱纹理与校园室内外 | Livox Avia＋单目RGB＋IMU；部分含曝光时间 | 5条含ArUco起终相对参考；非全程轨迹GT | 🟡 相对·端点 · 部分序列<br>进阶 |
| [HeLiPR](https://sites.google.com/view/heliprdataset) | 2023 | 汽车<br>车载异构激光与重复路线 | 四异构激光（含FMCW）＋IMU | INS＋外参及B样条，分别提供各激光6DoF | 🟡 6DoF · 全程<br>进阶 |
| [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html) | 2023 | 手持＋施工机器人<br>在建楼、地下停车场与隧道仓库 | 两套设备：旋转LiDAR/半球LiDAR＋多双目＋IMU | TLS控制点稀疏位置；无密集轨迹 | 🟡 3DoF位置 · 稀疏点位<br>挑战 |
| [SubT-MRS](https://superodometry.com/datasets) | 2023 | UGV/四足/UAV/手持<br>地下、黑暗、烟尘与长廊 | 激光、鱼眼/RGB、热红外、IMU、可选深度 | 外部静态扫描地图配准生成轨迹；属计算参考 | 🟡 6DoF · 全程<br>挑战 |
| [BotanicGarden](https://github.com/robot-pesg/BotanicGarden) | 2024 | 全地形四轮机器人<br>树林、草地、河岸与窄路 | 双激光、RGB/灰度双目、多IMU、轮速 | 独立测绘地图内算法定位生成6DoF，参考系为VLP16 | 🟡 6DoF · 全程<br>进阶 |
| [FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2) | 2024（论文） | 手持装置（原论文20条配套序列）<br>窄廊、长廊、矿井隧道与退化场景 | Livox Avia＋单目RGB＋IMU；部分含曝光时间 | 作者确认无轨迹GT；原始20条回到起点，可检查端点漂移 | 🔴 相对·端点 · 无<br>进阶 |
| [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/) | 2024 | 手持/四足/UGV/汽车<br>校园、建筑、地下车库与道路 | 激光、双目/事件、IMU、GNSS、轮/足传感器 | 3D棱镜位置或RTK/INS；部分汽车仅位置或算法baseline | 🟢 6DoF · 部分序列<br>进阶 |
| [GEODE](https://thisparticle.github.io/geode/) ★ | 2024 | 手持/UGV/船/汽车<br>平面、楼梯、隧道、水面与越野 | 异构LiDAR＋双目＋IMU | RTK/INS、Vicon、棱镜位置或PALoc；Avia楼梯无轨迹GT | 🟡 6DoF · 部分序列<br>进阶 |
| [MARS-LVIG](https://mars.hku.hk/dataset.html) ★ | 2024 | 工业无人机（下视）<br>机场、海岛、乡镇与山谷的高空下视飞行 | Livox Avia＋全局快门RGB＋IMU＋GNSS原始观测 | 低频RTK位置（约4DoF）；无完整姿态真值 | 🟡 4DoF位置+航向 · 全程<br>进阶 |
| [MCD](https://mcdviral.github.io/) | 2024 | 全地形车＋手持<br>亚洲与欧洲三个校园，日间与夜间 | 旋转＋非重复扫描LiDAR、双目、IMU、UWB | 测绘地图上的连续时间配准轨迹；与LiDAR/IMU输入同源 | 🟡 6DoF · 全程<br>进阶 |
| [M3DGR](https://github.com/sjtuyinjie/M3DGR) | 2025 | 轮式地面机器人<br>长廊、电梯与GNSS拒止场景 | 双Livox、RGB-D/全景、IMU、轮速、GNSS | RTK/动捕；退化子集仅ArUco起终相对变换 | 🟡 6DoF · 部分序列<br>进阶 |
| [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot) | 2025 | Ranger MINI3轮式机器人<br>校园道路、建筑、停车场与室内外切换 | 双目、双LiDAR、IMU、4D雷达、GNSS位置解、轮速/转角 | 室外GNSS/INS；室内AT128地图匹配＋INS，与激光输入同源 | 🟡 6DoF · 全程<br>进阶 |
| [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025) | 2025 | 人工背包采集平台<br>长廊、隧道、多层建筑、山地与室内外切换 | 双PandarXT-32＋MTi-630 IMU＋RTK-GNSS | RTK锚定的双LiDAR SLAM＋离线BA；与输入同源 | 🟡 6DoF · 全程<br>进阶 |

## 毫米波雷达

| 数据集 | 年份 | 平台 / 场景 | 传感器 | 轨迹参考 | 评测 · 起步 |
|---|---|---|---|---|---|
| [Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) ★ | 2019 | Oxford道路研究车<br>牛津重复城市路线 | 360°扫描雷达、双3D激光、相机、GNSS/INS | VO、视觉回环及GPS/INS优化的SE(2)相对参考，非完整6DoF。 | 🟡 SE(2)平面 · 全程<br>进阶 |
| [UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/) | 2019 | 有人驾驶汽车<br>长期道路采集与路线变化 | 多LiDAR＋相机＋毫米波/IMU/GNSS（依序列） | GPS-RTK位置参考；仅部分序列/区间有效 | 🟡 3DoF位置 · 部分序列<br>进阶 |
| [MulRan](https://sites.google.com/view/mulran-pr) ★ | 2020 | 道路车辆<br>城市、校园与重复路线 | 扫描雷达、64线激光、IMU、GPS | FOG/VRS-GPS/ICP融合SLAM基准轨迹，非独立外部GT。 | 🟡 6DoF · 全程<br>进阶 |
| [ColoRadar](https://arpg.colorado.edu/coloradar/) | 2021 | 手持/长板滑行<br>室内、室外与矿井 | 双毫米波FMCW雷达＋64线LiDAR＋IMU | LiDAR/IMU/回环优化参考；仅ASPEN子集另有Vicon。 | 🟡 6DoF · 全程<br>挑战 |
| [Boreas](https://www.boreas.utias.utoronto.ca/) ★ | 2022 | 道路研究车<br>长期重复路线与雨雪季节变化 | 扫描雷达、128线激光、可见光、IMU、轮速 | Applanix GNSS/IMU/轮速与RTX后处理参考；惯性应使用原始流。 | 🟢 6DoF · 全程<br>进阶 |
| [OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision) | 2022 | UGV/UAV/手持<br>室内多平台退化环境 | 毫米波雷达、LWIR热像、RGB-D、激光、IMU | UAV用Vicon；UGV用轮速、手持用A-LOAM伪GT；原仓库404。 | 🔴 6DoF · 部分序列<br>挑战 |
| [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/) | 2022 | Toyota Prius车载<br>代尔夫特城市交通 | 4D雷达＋64线LiDAR＋相机（标准单目流） | RTK-GPS/IMU/轮速融合位姿；雷达已运动补偿，需防GT泄漏。 | 🟡 6DoF · 部分序列<br>挑战 |
| [ColoRadar+](https://arpg.colorado.edu/coloradarplus/) | 2025（项目标注） | 多传感器架；部分电动自行车搭载<br>校园走廊、庭院、停车场与高速骑行 | 毫米波雷达＋IMU＋RGB-D；完整通道待核 | 官方称改进里程计参考；生成方法与逐序列覆盖待核 | 🔴 6DoF · 无<br>挑战 |

## GNSS 与城市导航

| 数据集 | 年份 | 平台 / 场景 | 传感器 | 轨迹参考 | 评测 · 起步 |
|---|---|---|---|---|---|
| [UrbanLoco](https://github.com/weisongwen/UrbanLoco) | 2020 | 香港/旧金山道路车<br>香港与旧金山城市道路 | 激光、相机、IMU、GNSS测量与位置解 | SPAN-CPT RTK-GNSS/INS参考；失锁期间精度须另查。 | 🟡 6DoF · 全程<br>进阶 |
| [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset) | 2021 | 香港/东京道路车<br>城市峡谷、隧道与道路 | GNSS原始RINEX、激光、IMU；香港含相机 | 香港SPAN-CPT后处理、东京POS LV620；pilot同步/东京标定受限。 | 🟡 6DoF · 全程<br>挑战 |
| [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset) | 2022 | 轮式地面机器人<br>校园、建筑遮挡、窄通道与动态交通 | 单目相机＋ADIS16465 IMU＋GNSS-RTK位置解 | 导航级GNSS/INS参考；失锁区间及下载包覆盖需按序列核对 | 🟡 6DoF · 依序列核对<br>进阶 |

## 评测前先检查这几件事

同一个“ATE = 0.1 m”，在动捕真值、RTK 参考和地图配准参考下含义完全不同。

- **参考轨迹与被评输入同源**：参考轨迹由数据集自己的LiDAR、IMU或图像算出来（地图配准、SLAM优化），再用来评测基于同一批数据的算法。建议：论文中写明参考的来源；有条件时换用独立测量（动捕、全站仪）的序列交叉验证。（例：NCLT、Newer College、SubT-MRS、MCD、KITTI-360、i2Nav-Robot室内序列、Backpack2025）
- **只有首尾段真值**：动捕只覆盖起点和终点附近的房间，中间长距离段没有真值。建议：按官方协议计算首尾对齐后的累计漂移；不要报告全程ATE。（例：TUM VI、TUM-VIE、TUM monoVO）
- **只有位置，或只有稀疏点位**：全站仪或RTK只给3D位置，有的只在少数控制点上有真值。建议：只报位置误差；按官方脚本做杆臂补偿；稀疏点位要说明点数与评分规则。（例：NTU VIRAL、Hilti 2021、Hilti–Oxford 2022、Hilti 2023、MARS-LVIG）
- **降维参考：SE(2)平面位姿**：参考只包含平面内的x、y和航向，高度、横滚、俯仰被固定为零。建议：评测时投影到平面；在论文中说明只评了3个自由度。（例：Oxford Radar RobotCar）
- **真值信息泄漏进输入**：部分输入数据已经用参考位姿处理过，或输入与参考来自同一套导航系统。建议：VoD雷达点云已做自车运动补偿，应优先用原始速度字段；Boreas应使用imu_raw.csv而非后处理的imu.csv；GNSS输入与RTK参考同源时要排除。（例：View of Delft、Boreas、FusionPortableV2、i2Nav-Robot、Backpack2025）
- **版本与硬件配置混淆**：同名或相近数据集的不同版本，传感器和真值方式往往完全不同。建议：写明具体版本和序列名。常见易混：M2DGR与M3DGR、Boreas与Boreas-RT、ColoRadar与ColoRadar+、FusionPortable与V2、Hilti 2021/2022/2023/2026、Newer College 2020与2021扩展、i2Nav-Robot（2025）与IC-GVINS Robot（2022）。（例：M2DGR、M3DGR、ColoRadar、ColoRadar+、FusionPortable 2022）
- **坐标系、外参与时间同步**：参考轨迹的参考系（IMU、LiDAR、棱镜、相机）与算法输出不一致；不同传感器频率和时钟不同。建议：评测前把轨迹转换到同一参考系；按时间戳插值而不是按帧号对齐；注意没有硬件同步的序列。（例：NTU VIRAL、Hilti 2023、DSEC、UrbanNav、BotanicGarden、i2Nav-Robot、Backpack2025、IC-GVINS Robot）
- **官方没有轨迹真值**：有些常用数据集本身就不提供轨迹真值，或真值说明尚未公开。建议：只做鲁棒性、失败率、闭环端点误差或地图一致性分析，并写明参考来源。（例：FAST-LIVO2、DSEC、ColoRadar+、R3LIVE）

**基本概念**

- **ATE（绝对轨迹误差）**：先把估计轨迹与参考对齐，再算逐点位置误差的RMSE。反映全局一致性，受回环影响大。
- **RPE / KITTI相对误差**：比较固定距离或时间间隔内的相对运动，反映局部漂移。里程计论文更常用。
- **对齐方式**：双目、LiDAR、VIO用SE(3)对齐；单目尺度不可观，需用Sim(3)对齐并单独讨论尺度漂移。
- **里程计 vs SLAM**：评测里程计时关闭回环与全局优化，否则测到的是整个SLAM系统。
- **工具**：常用evo（Python）计算ATE/RPE；部分数据集（Hilti、Boreas、KITTI）有官方评测脚本或在线榜单，以官方为准。

## 说明

- 本仓库**只提供介绍和官方链接**，不存放、不转发任何数据集文件。各数据集的版权与使用许可归原作者所有，下载前请阅读官方页面的条款。
- 所有条目都依据官方论文与项目页核实，但没有逐包下载验证。实际序列、标定、时间同步和真值覆盖以官方文档为准；每个数据集的详细说明与核实来源见交互式页面的详情页。
- “评测可用性”和“起步难度”是面向新同学的教学口径，不是官方分级。
- 发现错误或想推荐数据集，欢迎提 issue。
- 多维分类与总表组织借鉴了 [youngguncho/awesome-slam-datasets](https://github.com/youngguncho/awesome-slam-datasets)。

## 许可

[MIT](LICENSE)
