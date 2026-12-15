# SLAM Dataset Atlas · SLAM 数据集导航

**简体中文** · [English README](README.en.md)

公开 SLAM / 里程计数据集导览：按研究方向、传感器和平台检索，标出哪些已经饱和、哪些还有空间，并说明每个数据集的轨迹真值能说明什么、不能说明什么。

*A guide to public SLAM and odometry datasets, organized by research question. This repository only links to the official sources; it does not host any dataset files.*

## [中文网站](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh) · [English website](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en)

首页和数据集专页右上角可切换语言，浏览器会记住选择。搜索同时匹配中英文。分享英文专页时可用 [GEODE 的英文链接](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=GEODE) 这样的格式。

网站支持按研究方向、传感器、平台和饱和度筛选，可按年份、被引次数和 GitHub Star 排序；每个数据集有一页详细介绍（传感器配置、真值来源、使用注意、论文图片）。下面是文字版的研究问题索引、数据集总表和评测注意事项。

★ 表示近年（2024–2026）至少两篇不同方法的算法论文实际用过。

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
- **相关数据集：** [NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/)、[Boreas](https://www.boreas.utias.utoronto.ca/) ★、[UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/)、[MulRan](https://sites.google.com/view/mulran-pr) ★、[HeLiPR](https://sites.google.com/view/heliprdataset)、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[MCD](https://mcdviral.github.io/)、[Kimera-Multi](https://github.com/MIT-SPARK/Kimera-Multi-Data)

### 03. 视觉与激光失效时的替代模态：毫米波雷达、热红外

雨雪、烟尘、黑暗会让相机和激光同时变差。毫米波雷达穿透性好但噪声大、分辨率低；热红外不依赖可见光。核心是如何从这些"脏"数据里提取可靠运动约束。

- **可以追问：** 雷达噪声如何建模？多普勒速度能否直接约束自车运动？
- **建议先看：** [Boreas](https://www.boreas.utias.utoronto.ca/) ★，有官方里程计榜单和开发工具，参考轨迹质量较好，四季天气齐全。
- **相关数据集：** [Boreas](https://www.boreas.utias.utoronto.ca/) ★、[Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) ★、[MulRan](https://sites.google.com/view/mulran-pr) ★、[ColoRadar](https://arpg.colorado.edu/coloradar/)、[ColoRadar+](https://arpg.colorado.edu/coloradarplus/)、[View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/)、[OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision)、[M2DGR](https://sjtu-visys.github.io/M2DGR/) ★、[SubT-MRS](https://superodometry.com/datasets)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM)、[SNAIL Radar](https://snail-radar.github.io)、[GaRLILEO](https://garlileo.github.io/GaRLILEO/)

### 04. 高速剧烈运动与高动态范围：事件相机

普通相机在快速运动下会模糊，在强光暗光交替时会过曝或欠曝。事件相机只记录亮度变化，延迟低、动态范围大，但数据形式和传统图像完全不同。

- **可以追问：** 事件流如何与IMU紧耦合？什么时候事件比帧更有优势？
- **建议先看：** [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html)，规模小、格式简单，有动捕真值，适合先熟悉事件数据。
- **相关数据集：** [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html)、[TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset)、[UZH-FPV](https://fpv.ifi.uzh.ch/)、[MVSEC](https://daniilidis-group.github.io/mvsec/)、[DSEC](https://dsec.ifi.uzh.ch/)、[VECtor](https://star-datasets.github.io/vector/)、[CEAR](https://daroslab.github.io/cear/)

### 05. GNSS拒止与城市峡谷：卫星定位如何与局部里程计融合

高楼之间卫星信号被遮挡和反射（多径），定位会跳变；隧道里则完全没有信号。研究如何利用原始卫星观测与里程计紧耦合，以及信号恢复后如何消除累积误差。

- **可以追问：** 怎样识别并剔除多径观测？紧耦合比松耦合好多少？
- **建议先看：** [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset)，提供原始RINEX观测和独立的GNSS/INS参考，是GNSS融合方向的常用数据。
- **相关数据集：** [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset)、[UrbanLoco](https://github.com/weisongwen/UrbanLoco)、[Complex Urban](https://sites.google.com/view/complex-urban-dataset)、[MARS-LVIG](https://mars.hku.hk/dataset.html) ★、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)、[IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)、[GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset)、[GICI Dataset](https://github.com/chichengcn/gici-open-dataset)

### 06. 跨平台与异构传感器泛化

同一算法换到手持、四足、车载、无人机上，运动特性和传感器配置都会变。研究能否用一套参数跑通，以及不同LiDAR（旋转、非重复扫描、FMCW）之间的差异。

- **可以追问：** 哪些参数必须随平台调？算法对LiDAR扫描模式有多敏感？
- **建议先看：** [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/)，同一套传感器装在四类平台上，最适合做受控的跨平台对比。
- **相关数据集：** [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/)、[FusionPortable 2022](https://fusionportable.github.io/dataset/fusionportable/)、[GEODE](https://thisparticle.github.io/geode/) ★、[HeLiPR](https://sites.google.com/view/heliprdataset)、[SubT-MRS](https://superodometry.com/datasets)、[MCD](https://mcdviral.github.io/)、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[MVSEC](https://daniilidis-group.github.io/mvsec/)、[GrandTour](https://grand-tour.leggedrobotics.com/)

### 07. 非常规辅助传感器：气压、水压、UWB、轮速与磁力计

这些传感器单独都不能定位，但能提供某一维度的稳定约束：气压/水压约束高度，UWB提供到锚点的距离，轮速约束平面速度。研究它们在主传感器退化时能补上多少。

- **可以追问：** 辅助测量的误差（如气压漂移）怎样在线估计？
- **建议先看：** [ADVIO](https://github.com/AaltoVision/ADVIO)，可以用手机气压计研究楼层变化与电梯运动。森林越野场景可看 [FoMo](https://fomo.norlab.ulaval.ca)，水下压力测量可看 [AQUALOC](https://www.lirmm.fr/aqualoc/)。
- **相关数据集：** [ADVIO](https://github.com/AaltoVision/ADVIO)、[FoMo](https://fomo.norlab.ulaval.ca)、[AQUALOC](https://www.lirmm.fr/aqualoc/)、[NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★、[MCD](https://mcdviral.github.io/)、[Complex Urban](https://sites.google.com/view/complex-urban-dataset)、[NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Boreas](https://www.boreas.utias.utoronto.ca/) ★、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[UTIL](https://utiasdsl.github.io/util-uwb-dataset/)、[GrandTour](https://grand-tour.leggedrobotics.com/)、[Leg-KILO](https://github.com/ouguangjun/legkilo-dataset)、[LIKO](https://github.com/Mr-Zqr/LIKO)、[KILVO](https://github.com/JixinGao/KILVO)、[HR²-KILO](https://github.com/JixinGao/HR2-KILO)、[SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry)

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

## 数据集总表

由 `scripts/build.py` 根据 `data/datasets/` 自动生成，请勿手动修改。

<!-- datasets:start -->
| 数据集 | 年份 | 出处 | 平台 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|---|---|---|
| [KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php) | 2012 | CVPR | 汽车 | 双目灰度/彩色＋LiDAR | 00–10开放轨迹；11–21隐藏GT | 已饱和 |
| [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) | 2012 | IROS | 手持 / 头戴 | Kinect RGB-D＋加速度（非六轴IMU） | 外部100Hz动捕相机位姿；有效覆盖依序列 | 已饱和 |
| [ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html) | 2014 | ICRA | 仿真 | 合成RGB与深度 | 公开逐帧仿真6DoF位姿；客厅另有表面GT | 已饱和 |
| [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) | 2016 | IJRR | 无人机 | 双目灰度相机＋IMU | 公开对齐轨迹；Vicon为6DoF，Leica原测量为3D位置 | 已饱和 |
| [NCLT](https://robots.engin.umich.edu/nclt/) | 2016 | IJRR | 地面机器人 | 32 线 LiDAR、全景相机、IMU、RTK-GNSS、轮速 | LiDAR SLAM 与 RTK 融合 | 常用 |
| [TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset) | 2016 | arXiv | 手持 / 头戴 | 单目灰度相机；光度标定 | 首尾参考段评累计漂移，无全程GT；须关闭回环 | 常用 |
| [Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/) | 2017 | IJRR | 汽车 | 多相机、2D / 3D LiDAR、GPS/INS | GPS/INS；2020 年补充 RTK 真值 | 常用 |
| [PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/) | 2017 | ICRA | 手持 / 头戴 | 多路彩色/灰度相机＋3套IMU | 公开AprilTag定位位姿，约10cm位置精度 | 常用 |
| [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html) | 2017 | IJRR | 多平台 | 单目事件＋灰度帧＋IMU；另有仿真 | 手持序列公开6DoF动捕；滑台与合成另列 | 常用 |
| [ScanNet](http://www.scan-net.org) | 2017 | CVPR | 手持 / 头戴 | RGB＋深度（消费级） | BundleFusion重建位姿；非独立GT | 常用 |
| [ADVIO](https://github.com/AaltoVision/ADVIO) | 2018 | ECCV | 手持 / 头戴 | RGB＋IMU/磁力计＋气压计 | 公开100Hz位姿；由IMU与人工位置固定点计算 | 常用 |
| [MVSEC](https://daniilidis-group.github.io/mvsec/) | 2018 | RA-L | 多平台 | 双目事件相机（DAVIS）、LiDAR、IMU、GPS | 动捕 / LiDAR 里程计 | 常用 |
| [TUM-VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset) | 2018 | IROS | 手持 / 头戴 | 双目鱼眼相机、IMU | 动捕（长序列只有首尾有真值） | 常用 |
| [AQUALOC](https://www.lirmm.fr/aqualoc/) | 2019 | IJRR | 水下 / 水面 | 灰度相机、IMU/磁力计、压力/深度、传感器温度 | COLMAP离线参考并以深度定尺度；非外部GT且只覆盖抽样帧。 | 空间较大 |
| [Bonn RGB-D Dynamic](https://www.ipb.uni-bonn.de/data/rgbd-dynamic-dataset/) | 2019 | IROS | 手持 / 头戴 | RGB-D | 动捕 | 常用 |
| [KAIST Complex Urban](https://sites.google.com/view/complex-urban-dataset) | 2019 | IJRR | 汽车 | 2 × 16 线 LiDAR、2D LiDAR、双目、IMU、光纤陀螺、VRS-GPS、轮速 | VRS-GPS、光纤陀螺与 SLAM 融合 | 常用 |
| [Replica](https://github.com/facebookresearch/Replica-Dataset) | 2019 | arXiv | 仿真 | 渲染RGB＋深度 | 渲染轨迹即真值；另可评重建 | 已饱和 |
| [SemanticKITTI](http://www.semantic-kitti.org/) | 2019 | ICCV | 汽车 | 64 线 LiDAR | 逐点语义标注 | 常用 |
| [UZH-FPV](https://fpv.ifi.uzh.ch/) | 2019 | ICRA | 无人机 | 事件相机、双目相机、IMU | Leica 全站仪 | 常用 |
| [4Seasons](https://cvg.cit.tum.de/data/datasets/4seasons-dataset) | 2020 | GCPR | 汽车 | 双目相机、IMU、RTK-GNSS | RTK-GNSS 与视觉惯性融合，厘米级 | 空间较大 |
| [MulRan](https://sites.google.com/view/mulran-pr) | 2020 | ICRA | 汽车 | 64 线 LiDAR、Navtech 雷达、GPS | GPS 与 LiDAR 配准优化的基线轨迹 | 常用 |
| [Newer College](https://ori-drs.github.io/newer-college-dataset/) | 2020 | IROS | 手持 / 头戴 | 64 线 Ouster LiDAR、红外双目、IMU | 与 Leica 测绘级地图 ICP 配准，厘米级 | 常用 |
| [Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) | 2020 | ICRA | 汽车 | Navtech 雷达、LiDAR、相机、GPS/INS | 雷达优化里程计 + GPS/INS | 常用 |
| [TartanAir](https://theairlab.org/tartanair-dataset/) | 2020 | IROS | 仿真 | 双目、深度、光流、分割（仿真） | 仿真真值 | 常用 |
| [UrbanLoco](https://github.com/weisongwen/UrbanLoco) | 2020 | ICRA | 汽车 | 激光、相机、IMU、GNSS测量与位置解 | SPAN-CPT RTK-GNSS/INS参考；失锁期间精度须另查。 | 常用 |
| [UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/) | 2020 | IROS | 汽车 | 多LiDAR＋相机＋毫米波/IMU/GNSS（依序列） | GPS-RTK位置参考；仅部分序列/区间有效 | 常用 |
| [DSEC](https://dsec.ifi.uzh.ch/) | 2021 | RA-L | 汽车 | 双目事件相机、双目 RGB、LiDAR、RTK-GNSS | 视差与光流真值 | 常用 |
| [Hilti SLAM Challenge](https://hilti-challenge.com/) | 2021 | 挑战赛，RA-L 2023 | 手持 / 头戴 | LiDAR、多相机、IMU | 测量控制点 / 全站仪，毫米级 | 空间较大 |
| [TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset) | 2021 | IROS | 手持 / 头戴 | 双目事件＋双目灰度＋IMU | 公开120Hz动捕，通常覆盖首尾段 | 常用 |
| [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset) | 2021 | ION GNSS+ | 汽车 | 多接收机 GNSS 原始观测、LiDAR、相机、IMU | NovAtel SPAN-CPT RTK/INS | 空间较大 |
| [ColoRadar](https://arpg.colorado.edu/coloradar/) | 2022 | IJRR | 手持 / 头戴 | 双毫米波FMCW雷达＋64线LiDAR＋IMU | LiDAR/IMU/回环优化参考；仅ASPEN子集另有Vicon。 | 空间较大 |
| [GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset) | 2022 | T-RO（GVINS） | 多平台 | VI-Sensor 双目（MT9V034）、ADIS16448 IMU、u-blox ZED-F9P 原始 GNSS 观测 | 同一台 ZED-F9P 的 RTK 解（开阔处标称 1 cm） | 常用 |
| [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset) | 2022 | RA-L | 地面机器人 | 单目相机＋ADIS16465 IMU＋GNSS-RTK位置解 | 导航级GNSS/INS参考；失锁区间及下载包覆盖需按序列核对 | 常用 |
| [KITTI-360](https://www.cvlibs.net/datasets/kitti-360/) | 2022 | TPAMI | 汽车 | 双目＋双鱼眼、64线＋推扫激光、OXTS GPS/IMU | OXTS＋激光＋图像联合优化的位姿；与输入同源 | 常用 |
| [M2DGR](https://github.com/SJTU-ViSYS/M2DGR) | 2022 | RA-L | 地面机器人 | 6 鱼眼 + 天向相机、红外相机、事件相机、VI-Sensor、32 线 LiDAR、IMU、GNSS、RTK | 动捕、激光跟踪仪与 RTK | 常用 |
| [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) | 2022 | IJRR | 无人机 | 2 × 16 线 Ouster LiDAR、双目、IMU、UWB | Leica 激光跟踪仪 | 常用 |
| [OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision) | 2022 | IROS | 多平台 | 毫米波雷达、LWIR热像、RGB-D、激光、IMU | UAV用Vicon；UGV用轮速、手持用A-LOAM伪GT；原仓库404。 | 空间较大 |
| [VECtor](https://star-datasets.github.io/vector/) | 2022 | RA-L | 手持 / 头戴 | 双目事件相机、双目 RGB、RGB-D、LiDAR、IMU | 动捕（小场景）/ FARO 地图配准（大场景） | 空间较大 |
| [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/) | 2022 | RA-L | 汽车 | 4D雷达＋64线LiDAR＋相机（标准单目流） | RTK-GPS/IMU/轮速融合位姿；雷达已运动补偿，需防GT泄漏。 | 空间较大 |
| [Boreas](https://www.boreas.utias.utoronto.ca/) | 2023 | IJRR | 汽车 | 128 线 LiDAR、Navtech 雷达、相机、Applanix GNSS/INS | Applanix 后处理，厘米级 | 空间较大 |
| [GICI Dataset](https://github.com/chichengcn/gici-open-dataset) | 2023 | RA-L（GICI-LIB） | 汽车 | Tersus David30 多频 GNSS、BMI088 IMU、MT9V034 相机、Livox Mid-70 | 光纤 IMU 与 GNSS 原始观测联合后处理 | 空间较大 |
| [Kimera-Multi Data](https://github.com/MIT-SPARK/Kimera-Multi-Data) | 2023 | IROS | 地面机器人 | RealSense D455（RGB-D、双目红外、IMU）、Velodyne VLP-16 / Ouster OS1-64、轮速里程计 | LiDAR SLAM 建参考地图（室内加全站仪、室外加差分 GPS），再用 LOCUS 2.0 逐帧定位 | 空间较大 |
| [NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM) | 2023 | ITSC | 多平台 | Oculii Eagle 4D 雷达、iRay 热红外、Livox Horizon、网络相机、VN-100 IMU、u-blox F9P RTK | R2LIVE 里程计，再用 RTK（仅汽车序列）与回环做位姿图优化 | 空间较大 |
| [ScanNet++](https://scannetpp.mlsg.cit.tum.de/scannetpp/) | 2023 | ICCV | 手持 / 头戴 | 激光扫描仪、单反相机、iPhone RGB-D | 高精度激光扫描几何 + 语义标注 | 空间较大 |
| [WHU-Helmet](https://github.com/kafeiyin00/WHU-HelmetDataset) | 2023 | IEEE TGRS | 手持 / 头戴 | Livox Mid-70 或 Livox Avia（按序列）、IMU、全局快门相机；另有参考用光纤 IMU | 参考光纤 IMU + 渐进式轨迹校正后处理，人工测量特征点检核 | 空间较大 |
| [BotanicGarden](https://github.com/robot-pesg/BotanicGarden) | 2024 | RA-L | 地面机器人 | LiDAR、双目相机、IMU、轮速 | TLS 扫描地图 + 地图定位，0.6–2.3 cm | 空间较大 |
| [CEAR](https://daroslab.github.io/cear/) | 2024 | RA-L | 四足 | DAVIS346 / DVXplorer Lite 事件相机、RealSense D455、VLP-16、VN-100 IMU、12 个关节编码器 | 动捕室序列用 OptiTrack；其余用 Faster-LIO 估计 | 空间较大 |
| [ENWIDE](https://projects.asl.ethz.ch/datasets/enwide) | 2024 | ICRA 2024（COIN-LIO） | 手持 / 头戴 | Ouster OS0-128（Rev D）与其内置 IMU | Leica MS60 全站仪跟踪激光雷达顶部棱镜 | 空间较大 |
| [HeLiPR](https://sites.google.com/view/heliprdataset) | 2024 | IJRR | 汽车 | Ouster 128 线、Velodyne 16 线、Livox Avia、Aeva FMCW LiDAR | 每个 LiDAR 的全局位姿（UTM） | 空间较大 |
| [Leg-KILO Dataset](https://github.com/ouguangjun/legkilo-dataset) | 2024 | RA-L（Leg-KILO） | 四足 | Velodyne VLP-16、Go1 内置 IMU、12 个关节编码器、足端力传感器 | 先验地图或 GR-Fusion 等离线优化；走廊和斜坡序列起终点重合，用闭合误差评测 | 空间较大 |
| [LIKO Dataset](https://github.com/Mr-Zqr/LIKO) | 2024 | ICRA（LIKO） | 人形 / 双足 | Velodyne VLP-16、Xsens MTi-100、关节编码器、双脚六维力传感器 | VICON 动捕 | 空间较大 |
| [MARS-LVIG](https://mars.hku.hk/dataset.html) | 2024 | IJRR | 无人机 | Livox 固态 LiDAR、全局快门相机、IMU、GNSS 原始观测 | 机载 RTK + DJI L1 后处理建图 | 空间较大 |
| [MCD](https://mcdviral.github.io/) | 2024 | CVPR | 多平台 | 旋转式 Ouster LiDAR、非重复式 Livox LiDAR、相机、IMU、UWB | 在测绘级先验地图上配准的连续时间真值 | 空间较大 |
| [S3E](https://github.com/PengYu-Team/S3E) | 2024 | arXiv | 多平台 | 360° LiDAR、双目、IMU、UWB 相对测距 | 双天线 RTK（室外）/ 动捕起止点（室内） | 空间较大 |
| [SubT-MRS](https://superodometry.com/datasets) | 2024 | CVPR | 多平台 | LiDAR、鱼眼相机、IMU、热红外 | FARO 扫描先验地图配准 + 多源融合 | 空间较大 |
| [UTIL](https://utiasdsl.github.io/util-uwb-dataset/) | 2024 | IJRR | 无人机 | Decawave DWM1000 UWB（TDOA2 / TDOA3）、IMU、光流、ToF 测高 | Vicon 动捕（200 Hz，毫米级） | 空间较大 |
| [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025) | 2025 | RA-L | 手持 / 头戴 | 双PandarXT-32＋MTi-630 IMU＋RTK-GNSS | RTK锚定的双LiDAR SLAM＋离线BA；与输入同源 | 空间较大 |
| [ColoRadar+](https://arpg.colorado.edu/coloradarplus/) | 2025 | 项目主页 | 多平台 | 毫米波雷达＋IMU＋RGB-D；完整通道待核 | 官方称改进里程计参考；生成方法与逐序列覆盖待核 | 空间较大 |
| [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2) | 2025 | IJRR | 多平台 | LiDAR、双目相机、双目事件相机、IMU、GNSS/INS、轮速 / 腿部运动学 | 全站仪（手持、四足）/ RTK-INS（车辆）+ 彩色点云地图 | 空间较大 |
| [GEODE](https://thisparticle.github.io/geode/) | 2025 | IJRR | 多平台 | 三种不同 LiDAR（VLP-16、OS1-64、Livox Avia）、双目、IMU | 动捕 / 全站仪 / RTK-INS / 地图定位（按场景） | 空间较大 |
| [HeRCULES](https://sites.google.com/view/herculesdataset) | 2025 | ICRA | 汽车 | Continental ARS548 4D 雷达、Navtech RAS6 旋转雷达、Aeva FMCW LiDAR、双目相机、IMU、RTK-GPS | RTK-GPS/INS，按每个传感器分别给出位姿 | 空间较大 |
| [HR²-KILO Dataset](https://github.com/JixinGao/HR2-KILO) | 2025 | RA-L（HR²-KILO） | 人形 / 双足 | Livox Mid-360 及内置 IMU、腿部运动学 | 官方 README 未说明 | 空间较大 |
| [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot) | 2025 | arXiv | 地面机器人 | 双目、双LiDAR、IMU、4D雷达、GNSS位置解、轮速/转角 | 室外GNSS/INS；室内AT128地图匹配＋INS，与激光输入同源 | 空间较大 |
| [M3DGR](https://github.com/sjtuyinjie/M3DGR) | 2025 | arXiv | 地面机器人 | RGB-D、全景相机、Livox Avia + MID360、IMU、轮速、GNSS / RTK | RTK（室外）/ OptiTrack 动捕（室内） | 空间较大 |
| [SNAIL Radar](https://snail-radar.github.io) | 2025 | IJRR | 多平台 | Oculii Eagle 与 Continental ARS548 两款 4D 雷达、Hesai XT32、ZED2i、MTi3DK IMU、Bynav X36D GNSS/INS | 地面激光扫描（TLS）地图上的 LIO 定位，覆盖起止段；全程另有融合轨迹 | 空间较大 |
| [3DGS-SLAM Assets](https://github.com/lemonbaby2/3dgs-slam-assets) | 2026 | GitHub | 地面机器人 | 机器人传感器 rosbag（激光/视觉里程计原始数据） | 来源未说明轨迹真值 | 空间较大 |
| [AquaTriV](https://github.com/Water-Scanner/AquaTriV-Kit) | 2026 | GitHub | 水下 / 水面 | 单目与双目相机、事件相机、3D 激光扫描仪、IMU、DVL 声学传感器、压力传感器 | 室内为动作捕捉系统（MCS），室外为 INS + Colmap（OpenGT）的连续 6-DoF 定位真值；稠密建图真值来自毫米级 3D 激光重建 | 空间较大 |
| [CAVERS](https://github.com/spaceuma/cavers) | 2026 | RA-L | 多平台 | RealSense D435i（RGB-D + IMU）、Optris PI640i 热红外、Velodyne VLP-16 | 洞内 OptiTrack 动捕（10 台），约 120 Hz，毫米级；少数序列缺失 | 空间较大 |
| [FoMo](https://fomo.norlab.ulaval.ca) | 2026 | IJRR | 地面机器人 | 两台激光雷达、Navtech 雷达、双目 + 单目相机、两台 IMU、三台 GNSS、气压计、麦克风、轮速 | 三台车载 GNSS + 基站的 PPK 后处理（只有位置） | 空间较大 |
| [GaRLILEO Dataset](https://garlileo.github.io/GaRLILEO/) | 2026 | IJRR（GaRLILEO） | 四足 | TI IWR1843 毫米波雷达、MicroStrain 3DM-GV7 IMU、Spot 关节与足端状态；Ouster OS1-32 仅用于生成真值 | Leica RTC360 地面激光扫描先验地图上的 LiDAR 定位；动捕序列用 Vicon | 空间较大 |
| [GrandTour](https://grand-tour.leggedrobotics.com/) | 2026 | IJRR | 四足 | Livox Mid-360、Hesai XT32、VLP-16；10 台相机与 6 台深度相机；多个 IMU；NovAtel CPT7 GNSS/INS；关节位置 / 速度 / 力矩 | Leica 全站仪 + 双天线 RTK-GNSS/INS + IMU 因子图融合（Holistic Fusion） | 空间较大 |
| [Hilti-Trimble-Oxford](https://hilti-trimble-challenge.com/dataset-2026) | 2026 | 2026 挑战赛，arXiv | 手持 / 头戴 | Insta360 ONE RS 一英寸 360° 相机（双鱼眼）与内置 IMU；真值用激光惯性 SLAM 系统 | 激光惯性 SLAM 轨迹经联合标定转到相机坐标系 | 空间较大 |
| [Journey Dataset](https://journey.insait.ai) | 2026 | arXiv | 手持 / 头戴 | 第一人称视频、360°全景相机、GPS | GPS 轨迹，覆盖约 430 km 路线；未说明更高精度参考轨迹 | 空间较大 |
| [KILVO Dataset](https://github.com/JixinGao/KILVO) | 2026 | TMECH（KILVO） | 人形 / 双足 | G1 头部 Livox Mid-360 及内置 IMU、RealSense D455、海康工业相机、腿部运动学 | 只有起终点相对位移（机械装置人工测量），没有轨迹真值 | 空间较大 |
| [Radio-Atlas RF Benchmark](https://radio-atlas.github.io/benchmark/) | 2026 | arXiv | 多平台 | 射频测量（28.5/60.5/83.5 GHz）、RGB 相机、LiDAR、接收机位姿 | 来源未说明轨迹真值；提供接收机位姿与精化三维模型 | 空间较大 |
| [RTK-SLAM Dataset](https://rtk-slam-dataset.github.io/) | 2026 | ISPRS Congress 2026 | 手持 / 头戴 | Livox MID360（内置 IMU）、200 万像素全局快门相机、UM980 RTK 接收机 | 静态 GNSS 锚点 + Leica TS16 全站仪测控制点，优于 1 cm | 空间较大 |
| [SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry) | 2026 | arXiv（SSIO） | 人形 / 双足 | 骨盆 IMU、29 个关节的位置 / 速度 / 估计力矩 | SuperOdom 激光惯性里程计输出的位姿与速度 | 空间较大 |
<!-- datasets:end -->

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

## 每周检索新数据集

[Discover SLAM datasets](https://github.com/Junhui-Lei/slam-dataset-atlas/actions/workflows/discover.yml) 每周一 UTC 00:17（北京时间 08:17，日本时间 09:17）检索最近 14 天的 arXiv 论文和 GitHub 新仓库。两周的检索窗口让前一周尚未被索引的条目有机会出现在下次结果里。

1. 在 [Actions secrets](https://github.com/Junhui-Lei/slam-dataset-atlas/settings/secrets/actions) 添加仓库密钥 `DEEPSEEK_API_KEY`。只填写密钥原文。
2. 在 [Actions 设置](https://github.com/Junhui-Lei/slam-dataset-atlas/settings/actions) 的 **Workflow permissions** 下启用 **Allow GitHub Actions to create and approve pull requests**。工作流只创建 PR，合并由维护者决定。
3. 在 **Actions → Discover SLAM datasets → Run workflow** 选择 `main` 可立即运行。勾选仅检索或未设置密钥时，只在运行摘要中列出检索线索，跳过模型调用和 PR。

[检索脚本](scripts/discover.py) 按顺序查询两个来源。

- **arXiv** 按提交时间从新到旧取最多 100 篇。标题需含 `dataset`、`data set` 或 `benchmark`，摘要需含 `SLAM`、`odometry`、`visual localization` 或 `lidar localization`。摘要和备注没有外部链接的论文只列在运行摘要里。
- **GitHub** 在新仓库的名称、简介和主题中搜索 `SLAM dataset` 和 `odometry dataset`。每组按星数取前 50 个，排除复刻和已归档仓库。

脚本按项目链接、论文和名称去重，也会检查待审 PR 中的数据集文件名。每次最多调用 DeepSeek 20 次，按 API 用量计费。模型从论文摘要和备注，或仓库简介及 README 前 7,000 个字符中整理双语条目。入口链接必须来自检索结果，实际下载情况需人工核实。通过校验后，同批新增条目、译文、中英文 README 总表和站点索引一起提交到候选分支。没有新增时不创建 PR。

如果候选分支已推送但创建 PR 失败，在运行摘要中找到分支名。修复权限后，手动运行时选择该 `datasets/weekly-…` 分支并取消勾选“仅检索”。工作流会校验已有数据并尝试创建 PR，无需再次调用 DeepSeek。向候选分支推送修改也会触发这项检查。已有 PR 时会沿用原 PR。

本地可用 `python scripts/discover.py --dry-run` 只检索。设置同名环境变量后，运行 `python scripts/discover.py --days 14 --limit 20` 将候选写入工作区，再运行构建脚本更新索引。定时频率和调用上限在 `.github/workflows/discover.yml` 中配置。

### 在 PR 里选择要收录的数据集

候选默认全部保留。要只收录第 2 和第 3 项，在每周 PR 的 **Conversation** 页底部新发一条评论，单独写一行 `/keep 2 3`。编号见 PR 正文。只有具备仓库写入权限的人可以筛选。

机器人会在原分支同步条目、译文、中英文总表和网站索引，更新 PR 正文并回复。无需重新检索或调用 DeepSeek。编号始终不变，每次都要列出要保留的全部编号。例如改发 `/keep 1 3` 会从首次提交恢复第 1 项，并移除第 2 项。请新发评论，编辑旧评论不会触发更新。编号无效时整条指令不生效。全部放弃时可直接关闭 PR。

等机器人回复后，在 **Files changed** 确认最终变更。请打开原始链接，确认数据可获取，核对年份、许可、传感器、真值覆盖范围和译文。年份默认取论文首次提交年或仓库创建年，饱和度默认标为“空间较大”。如需编辑，选好后修改候选分支的 YAML 并重新运行 `python scripts/build.py`。维护者合并到 `main` 后网站才会发布。

## 添加或修改数据集

1. 复制 `data/datasets/_template.yml`，改名为小写加连字符的文件名，例如 `my-dataset.yml`。
2. 填写必填字段，删除留空的可选段。在 `data/en.yml` 添加对应译文，例如 `"室内长廊": "Indoor corridor"`。相同原文共用译文，缺少译文时显示原文。将 `data/site.yml` 的 `updated` 设为更新月份（YYYY-MM）。
3. 如果图片用的是外链，可以运行 `python scripts/fetch_images.py my-dataset` 下载到 `images/`。
4. 运行 `python scripts/build.py`，校验字段并更新两份 README 的数据集总表和 `data/site.json`。
5. 将更新后的 YAML、图片、`data/site.json`、`README.md` 和 `README.en.md` 一并提交。

想放进“代表数据集”，在 `data/site.yml` 的 `tour` 里加上名称。新增研究方向改 `data/directions.yml`，新增传感器标签或平台改 `data/site.yml`。

## 本地预览

```bash
pip install -r requirements.txt
python scripts/build.py
python -m http.server -d _site 8000
# 浏览器打开 http://localhost:8000
```

页面通过 `fetch` 读取 `data/site.json`，直接双击 `index.html` 会加载失败。需要离线查看或分享单个文件时，用 `_site/standalone.html`，它把数据、样式和脚本都内嵌在一个文件里；加上 `--embed-images` 还会把仓库里的图片转成 base64 一并内嵌。

## 目录结构

```
index.html              页面骨架
assets/                 样式与页面逻辑
data/datasets/*.yml     每个数据集一个文件（_template.yml 是模板）
data/directions.yml     研究方向
data/frameworks.yml     开源 LIO 框架自带的数据
data/site.yml           更新月份、传感器标签、平台、饱和度说明、代表数据集列表
data/en.yml             数据集、研究方向和框架的英文译文
data/site.json          build.py 生成的站点索引，用于从 main 根目录发布
images/                 下载到仓库里的论文 / 官网图片
scripts/                build.py（校验 + 构建）、discover.py（定期检索）、validate.py、fetch_images.py
.github/workflows/      每周检索、构建并发布到 GitHub Pages
```

GitHub Pages 从 `main` 根目录发布时，首页使用随提交更新的 `data/site.json`。如需发布包含离线单文件在内的完整 `_site/`，可在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

## 说明

- 本仓库**只提供介绍和官方链接**，不存放、不转发任何数据集文件。各数据集的版权与使用许可归原作者所有，下载前请阅读官方页面的条款。
- 条目依据官方论文与项目页整理，但没有逐包下载验证。实际序列、标定、时间同步和真值覆盖以官方文档为准。
- 饱和度、评测可用性和起步难度是整理者的判断，不是官方分级。
- 被引次数来自 OpenAlex，通常低于 Google Scholar；GitHub Star 为统计当天的数值，部分仓库是工具包而非数据本身。
- 发现错误或想推荐数据集，欢迎提 issue 或 pull request。
- 多维分类与总表组织借鉴了 [youngguncho/awesome-slam-datasets](https://github.com/youngguncho/awesome-slam-datasets)。

## 许可

[MIT](LICENSE)
