[![SLAM Dataset Atlas · 点击打开交互式网站](assets/atlas.svg)](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh)

<h1 align="center">
  <a href="https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh">打开数据集网站 ↗</a>
</h1>

<p align="center">
  <a href="https://junhui-lei.github.io/slam-dataset-atlas/">junhui-lei.github.io/slam-dataset-atlas/</a>
</p>

<p align="center">
  按研究方向、传感器和平台筛选 SLAM 与里程计数据集，查看轨迹真值和评测建议。
</p>

<p align="center">
  <a href="https://junhui-lei.github.io/slam-dataset-atlas/?lang=en"><strong>English site ↗</strong></a> ·
  <a href="README.en.md">EN docs</a> ·
  <a href="#数据集总表">总表</a> ·
  <a href="#评测指南">评测</a> ·
  <a href="#添加或修改数据集">反馈</a>
</p>

## 按研究问题

点主题看实验思路，点数据集名称打开专页。

| 研究问题 | 推荐数据集与实验 |
| --- | --- |
| [几何退化](docs/research.zh.md#激光配准退化) | **[GEODE](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=GEODE)** · 在隧道中，比较不同 LiDAR 沿通道方向的漂移。 |
| [跨季节定位](docs/research.zh.md#跨季节定位) | **[NCLT](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=NCLT)** · 用同一张地图，逐月比较重定位成功率。 |
| [恶劣天气](docs/research.zh.md#雨雪与低能见度) | **[Boreas](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=Boreas)** · 对比雷达与 LiDAR 在晴天和雪天的误差。 |
| [事件相机](docs/research.zh.md#事件相机) | **[RPG Event-Camera](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=RPG%20Event-Camera)** · 快速转动时，对比事件与图像的跟踪误差。 |
| [城市峡谷](docs/research.zh.md#城市峡谷) | **[UrbanNav](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=UrbanNav)** · 分别融合 GNSS 原始观测和位置解，比较定位误差。 |
| [跨平台泛化](docs/research.zh.md#跨平台泛化) | **[FusionPortableV2](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=FusionPortableV2)** · 用同一套参数测试手持、四足和车载序列。 |
| [辅助传感器](docs/research.zh.md#辅助传感器) | **[ADVIO](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=ADVIO)** · 在电梯里，比较有无气压计时的高度误差。 |
| [手持 VIO](docs/research.zh.md#手持视觉惯性里程计) | **[TUM-VI](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=TUM-VI)** · 改变相机与 IMU 的时间偏差，观察轨迹误差。 |
| [学习式 VO](docs/research.zh.md#视觉里程计泛化) | **[TartanAir](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=TartanAir)** · 在仿真中训练 VO，用真实序列测试泛化能力。 |
| [神经建图](docs/research.zh.md#神经稠密建图) | **[Replica](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=Replica)** · 比较 NeRF 和 3DGS 的跟踪精度、重建质量与显存占用。 |
| [无人机 VIO](docs/research.zh.md#无人机里程计) | **[EuRoC MAV](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=EuRoC%20MAV)** · 先在动捕房间调通 VIO，再测试机器大厅序列。 |
| [轨迹评测](docs/research.zh.md#轨迹评测) | **[NTU VIRAL](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#ds=NTU%20VIRAL)** · 对比杆臂补偿前后，棱镜位置的估计误差。 |

## 数据集总表

[在线筛选](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#catalog)支持中英文搜索，可组合选择研究方向、传感器、平台和饱和度，按年份、被引次数或 GitHub Star 排序。跨平台数据请看「多平台」分组。

<!-- datasets:start -->
**79 个数据集** · 按平台展开，组内按年份从新到旧排列。点击名称访问官方来源。

<details>
<summary><strong>汽车</strong> · 18</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [SPECTRA](https://litis-spectra.univ-rouen.fr/)<br>2026 · arXiv | 双目事件相机、双目 RGB 相机、32 线 LiDAR、RTK 辅助 GNSS/INS | 每条序列的轨迹锚定于 GNSS/INS；深度帧提供实测 LiDAR 稀疏真值、稠密深度图、逐像素支持图、运动物体层和双目视差 | 空间较大 |
| [HeRCULES](https://sites.google.com/view/herculesdataset)<br>2025 · ICRA | Continental ARS548 4D 雷达、Navtech RAS6 旋转雷达、Aeva FMCW LiDAR、双目相机、IMU、RTK-GPS | RTK-GPS/INS，按每个传感器分别给出位姿 | 空间较大 |
| [HeLiPR](https://sites.google.com/view/heliprdataset)<br>2024 · IJRR | Ouster 128 线、Velodyne 16 线、Livox Avia、Aeva FMCW LiDAR | 每个 LiDAR 的全局位姿（UTM） | 空间较大 |
| [Boreas](https://www.boreas.utias.utoronto.ca/)<br>2023 · IJRR | 128 线 LiDAR、Navtech 雷达、相机、Applanix GNSS/INS | Applanix 后处理，厘米级 | 空间较大 |
| [GICI Dataset](https://github.com/chichengcn/gici-open-dataset)<br>2023 · RA-L（GICI-LIB） | Tersus David30 多频 GNSS、BMI088 IMU、MT9V034 相机、Livox Mid-70 | 光纤 IMU 与 GNSS 原始观测联合后处理 | 空间较大 |
| [KITTI-360](https://www.cvlibs.net/datasets/kitti-360/)<br>2022 · TPAMI | 双目＋双鱼眼、64线＋推扫激光、OXTS GPS/IMU | OXTS＋激光＋图像联合优化的位姿；与输入同源 | 常用 |
| [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/)<br>2022 · RA-L | 4D雷达＋64线LiDAR＋相机（标准单目流） | RTK-GPS/IMU/轮速融合位姿；雷达已运动补偿，需防GT泄漏。 | 空间较大 |
| [DSEC](https://dsec.ifi.uzh.ch/)<br>2021 · RA-L | 双目事件相机、双目 RGB、LiDAR、RTK-GNSS | 视差与光流真值 | 常用 |
| [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset)<br>2021 · ION GNSS+ | 多接收机 GNSS 原始观测、LiDAR、相机、IMU | NovAtel SPAN-CPT RTK/INS | 空间较大 |
| [4Seasons](https://cvg.cit.tum.de/data/datasets/4seasons-dataset)<br>2020 · GCPR | 双目相机、IMU、RTK-GNSS | RTK-GNSS 与视觉惯性融合，厘米级 | 空间较大 |
| [MulRan](https://sites.google.com/view/mulran-pr)<br>2020 · ICRA | 64 线 LiDAR、Navtech 雷达、GPS | GPS 与 LiDAR 配准优化的基线轨迹 | 常用 |
| [Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/)<br>2020 · ICRA | Navtech 雷达、LiDAR、相机、GPS/INS | 雷达优化里程计 + GPS/INS | 常用 |
| [UrbanLoco](https://github.com/weisongwen/UrbanLoco)<br>2020 · ICRA | 激光、相机、IMU、GNSS测量与位置解 | SPAN-CPT RTK-GNSS/INS参考；失锁期间精度须另查。 | 常用 |
| [UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/)<br>2020 · IROS | 多LiDAR＋相机＋毫米波/IMU/GNSS（依序列） | GPS-RTK位置参考；仅部分序列/区间有效 | 常用 |
| [KAIST Complex Urban](https://sites.google.com/view/complex-urban-dataset)<br>2019 · IJRR | 2 × 16 线 LiDAR、2D LiDAR、双目、IMU、光纤陀螺、VRS-GPS、轮速 | VRS-GPS、光纤陀螺与 SLAM 融合 | 常用 |
| [SemanticKITTI](http://www.semantic-kitti.org/)<br>2019 · ICCV | 64 线 LiDAR | 逐点语义标注 | 常用 |
| [Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/)<br>2017 · IJRR | 多相机、2D / 3D LiDAR、GPS/INS | GPS/INS；2020 年补充 RTK 真值 | 常用 |
| [KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php)<br>2012 · CVPR | 双目灰度/彩色＋LiDAR | 00–10开放轨迹；11–21隐藏GT | 已饱和 |

</details>

<details>
<summary><strong>无人机</strong> · 5</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [MARS-LVIG](https://mars.hku.hk/dataset.html)<br>2024 · IJRR | Livox 固态 LiDAR、全局快门相机、IMU、GNSS 原始观测 | 机载 RTK + DJI L1 后处理建图 | 空间较大 |
| [UTIL](https://utiasdsl.github.io/util-uwb-dataset/)<br>2024 · IJRR | Decawave DWM1000 UWB（TDOA2 / TDOA3）、IMU、光流、ToF 测高 | Vicon 动捕（200 Hz，毫米级） | 空间较大 |
| [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/)<br>2022 · IJRR | 2 × 16 线 Ouster LiDAR、双目、IMU、UWB | Leica 激光跟踪仪 | 常用 |
| [UZH-FPV](https://fpv.ifi.uzh.ch/)<br>2019 · ICRA | 事件相机、双目相机、IMU | Leica 全站仪 | 常用 |
| [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/)<br>2016 · IJRR | 双目灰度相机＋IMU | 公开对齐轨迹；Vicon为6DoF，Leica原测量为3D位置 | 已饱和 |

</details>

<details>
<summary><strong>地面机器人</strong> · 8</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [FoMo](https://fomo.norlab.ulaval.ca)<br>2026 · IJRR | 两台激光雷达、Navtech 雷达、双目 + 单目相机、两台 IMU、三台 GNSS、气压计、麦克风、轮速 | 三台车载 GNSS + 基站的 PPK 后处理（只有位置） | 空间较大 |
| [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)<br>2025 · arXiv | 双目、双LiDAR、IMU、4D雷达、GNSS位置解、轮速/转角 | 室外GNSS/INS；室内AT128地图匹配＋INS，与激光输入同源 | 空间较大 |
| [M3DGR](https://github.com/sjtuyinjie/M3DGR)<br>2025 · arXiv | RGB-D、全景相机、Livox Avia + MID360、IMU、轮速、GNSS / RTK | RTK（室外）/ OptiTrack 动捕（室内） | 空间较大 |
| [BotanicGarden](https://github.com/robot-pesg/BotanicGarden)<br>2024 · RA-L | LiDAR、双目相机、IMU、轮速 | TLS 扫描地图 + 地图定位，0.6–2.3 cm | 空间较大 |
| [Kimera-Multi Data](https://github.com/MIT-SPARK/Kimera-Multi-Data)<br>2023 · IROS | RealSense D455（RGB-D、双目红外、IMU）、Velodyne VLP-16 / Ouster OS1-64、轮速里程计 | LiDAR SLAM 建参考地图（室内加全站仪、室外加差分 GPS），再用 LOCUS 2.0 逐帧定位 | 空间较大 |
| [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)<br>2022 · RA-L | 单目相机＋ADIS16465 IMU＋GNSS-RTK位置解 | 导航级GNSS/INS参考；失锁区间及下载包覆盖需按序列核对 | 常用 |
| [M2DGR](https://github.com/SJTU-ViSYS/M2DGR)<br>2022 · RA-L | 6 鱼眼 + 天向相机、红外相机、事件相机、VI-Sensor、32 线 LiDAR、IMU、GNSS、RTK | 动捕、激光跟踪仪与 RTK | 常用 |
| [NCLT](https://robots.engin.umich.edu/nclt/)<br>2016 · IJRR | 32 线 LiDAR、全景相机、IMU、RTK-GNSS、轮速 | LiDAR SLAM 与 RTK 融合 | 常用 |

</details>

<details>
<summary><strong>四足</strong> · 4</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [GaRLILEO Dataset](https://garlileo.github.io/GaRLILEO/)<br>2026 · IJRR（GaRLILEO） | TI IWR1843 毫米波雷达、MicroStrain 3DM-GV7 IMU、Spot 关节与足端状态；Ouster OS1-32 仅用于生成真值 | Leica RTC360 地面激光扫描先验地图上的 LiDAR 定位；动捕序列用 Vicon | 空间较大 |
| [GrandTour](https://grand-tour.leggedrobotics.com/)<br>2026 · IJRR | Livox Mid-360、Hesai XT32、VLP-16；10 台相机与 6 台深度相机；多个 IMU；NovAtel CPT7 GNSS/INS；关节位置 / 速度 / 力矩 | Leica 全站仪 + 双天线 RTK-GNSS/INS + IMU 因子图融合（Holistic Fusion） | 空间较大 |
| [CEAR](https://daroslab.github.io/cear/)<br>2024 · RA-L | DAVIS346 / DVXplorer Lite 事件相机、RealSense D455、VLP-16、VN-100 IMU、12 个关节编码器 | 动捕室序列用 OptiTrack；其余用 Faster-LIO 估计 | 空间较大 |
| [Leg-KILO Dataset](https://github.com/ouguangjun/legkilo-dataset)<br>2024 · RA-L（Leg-KILO） | Velodyne VLP-16、Go1 内置 IMU、12 个关节编码器、足端力传感器 | 先验地图或 GR-Fusion 等离线优化；走廊和斜坡序列起终点重合，用闭合误差评测 | 空间较大 |

</details>

<details>
<summary><strong>人形 / 双足</strong> · 4</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [KILVO Dataset](https://github.com/JixinGao/KILVO)<br>2026 · TMECH（KILVO） | G1 头部 Livox Mid-360 及内置 IMU、RealSense D455、海康工业相机、腿部运动学 | 只有起终点相对位移（机械装置人工测量），没有轨迹真值 | 空间较大 |
| [SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry)<br>2026 · arXiv（SSIO） | 骨盆 IMU、29 个关节的位置 / 速度 / 估计力矩 | SuperOdom 激光惯性里程计输出的位姿与速度 | 空间较大 |
| [HR²-KILO Dataset](https://github.com/JixinGao/HR2-KILO)<br>2025 · RA-L（HR²-KILO） | Livox Mid-360 及内置 IMU、腿部运动学 | 官方 README 未说明 | 空间较大 |
| [LIKO Dataset](https://github.com/Mr-Zqr/LIKO)<br>2024 · ICRA（LIKO） | Velodyne VLP-16、Xsens MTi-100、关节编码器、双脚六维力传感器 | VICON 动捕 | 空间较大 |

</details>

<details>
<summary><strong>手持 / 头戴</strong> · 20</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [60GHz Indoor Radio SLAM Dataset](https://github.com/BaiLiping/60GHz_Indoor_Data)<br>2026 · GitHub | 60 GHz 毫米波收发机（Sivers EVK06002，共享时钟，400 MHz 带宽，记录时延、到达/离开方位角与复增益） | 来源未说明轨迹真值；提供 45 个接收机位置的测量坐标（survey.csv）与楼层平面几何 | 空间较大 |
| [Hilti-Trimble-Oxford](https://hilti-trimble-challenge.com/dataset-2026)<br>2026 · 2026 挑战赛，arXiv | Insta360 ONE RS 一英寸 360° 相机（双鱼眼）与内置 IMU；真值用激光惯性 SLAM 系统 | 激光惯性 SLAM 轨迹经联合标定转到相机坐标系 | 空间较大 |
| [Journey Dataset](https://journey.insait.ai)<br>2026 · arXiv | 第一人称视频、360°全景相机、GPS | GPS 轨迹，覆盖约 430 km 路线；未说明更高精度参考轨迹 | 空间较大 |
| [RTK-SLAM Dataset](https://rtk-slam-dataset.github.io/)<br>2026 · ISPRS Congress 2026 | Livox MID360（内置 IMU）、200 万像素全局快门相机、UM980 RTK 接收机 | 静态 GNSS 锚点 + Leica TS16 全站仪测控制点，优于 1 cm | 空间较大 |
| [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)<br>2025 · RA-L | 双PandarXT-32＋MTi-630 IMU＋RTK-GNSS | RTK锚定的双LiDAR SLAM＋离线BA；与输入同源 | 空间较大 |
| [ENWIDE](https://projects.asl.ethz.ch/datasets/enwide)<br>2024 · ICRA 2024（COIN-LIO） | Ouster OS0-128（Rev D）与其内置 IMU | Leica MS60 全站仪跟踪激光雷达顶部棱镜 | 空间较大 |
| [ScanNet++](https://scannetpp.mlsg.cit.tum.de/scannetpp/)<br>2023 · ICCV | 激光扫描仪、单反相机、iPhone RGB-D | 高精度激光扫描几何 + 语义标注 | 空间较大 |
| [WHU-Helmet](https://github.com/kafeiyin00/WHU-HelmetDataset)<br>2023 · IEEE TGRS | Livox Mid-70 或 Livox Avia（按序列）、IMU、全局快门相机；另有参考用光纤 IMU | 参考光纤 IMU + 渐进式轨迹校正后处理，人工测量特征点检核 | 空间较大 |
| [ColoRadar](https://arpg.colorado.edu/coloradar/)<br>2022 · IJRR | 双毫米波FMCW雷达＋64线LiDAR＋IMU | LiDAR/IMU/回环优化参考；仅ASPEN子集另有Vicon。 | 空间较大 |
| [VECtor](https://star-datasets.github.io/vector/)<br>2022 · RA-L | 双目事件相机、双目 RGB、RGB-D、LiDAR、IMU | 动捕（小场景）/ FARO 地图配准（大场景） | 空间较大 |
| [Hilti SLAM Challenge](https://hilti-challenge.com/)<br>2021 · 挑战赛，RA-L 2023 | LiDAR、多相机、IMU | 测量控制点 / 全站仪，毫米级 | 空间较大 |
| [TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset)<br>2021 · IROS | 双目事件＋双目灰度＋IMU | 公开120Hz动捕，通常覆盖首尾段 | 常用 |
| [Newer College](https://ori-drs.github.io/newer-college-dataset/)<br>2020 · IROS | 64 线 Ouster LiDAR、红外双目、IMU | 与 Leica 测绘级地图 ICP 配准，厘米级 | 常用 |
| [Bonn RGB-D Dynamic](https://www.ipb.uni-bonn.de/data/rgbd-dynamic-dataset/)<br>2019 · IROS | RGB-D | 动捕 | 常用 |
| [ADVIO](https://github.com/AaltoVision/ADVIO)<br>2018 · ECCV | RGB＋IMU/磁力计＋气压计 | 公开100Hz位姿；由IMU与人工位置固定点计算 | 常用 |
| [TUM-VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset)<br>2018 · IROS | 双目鱼眼相机、IMU | 动捕（长序列只有首尾有真值） | 常用 |
| [PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/)<br>2017 · ICRA | 多路彩色/灰度相机＋3套IMU | 公开AprilTag定位位姿，约10cm位置精度 | 常用 |
| [ScanNet](http://www.scan-net.org)<br>2017 · CVPR | RGB＋深度（消费级） | BundleFusion重建位姿；非独立GT | 常用 |
| [TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset)<br>2016 · arXiv | 单目灰度相机；光度标定 | 首尾参考段评累计漂移，无全程GT；须关闭回环 | 常用 |
| [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset)<br>2012 · IROS | Kinect RGB-D＋加速度（非六轴IMU） | 外部100Hz动捕相机位姿；有效覆盖依序列 | 已饱和 |

</details>

<details>
<summary><strong>多平台</strong> · 15</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [CAVERS](https://github.com/spaceuma/cavers)<br>2026 · RA-L | RealSense D435i（RGB-D + IMU）、Optris PI640i 热红外、Velodyne VLP-16 | 洞内 OptiTrack 动捕（10 台），约 120 Hz，毫米级；少数序列缺失 | 空间较大 |
| [MTG](https://github.com/osayed11/MTG)<br>2026 · GitHub | LiDAR、相机、IMU（ROS 2 记录，含标定文件） | OptiTrack 光学动捕参考位置，覆盖全部 25 次记录的多机器人轨迹 | 空间较大 |
| [NeuROAM](https://neufieldrobotics.github.io/NeuROAM/)<br>2026 · arXiv | 双目相机、LiDAR、惯性测量单元、机器人间链路统计，共享 GNSS 驯服时钟 | 提供统一坐标系下的真值轨迹，以及 246 个人工核验的机器人内/机器人间重访 | 空间较大 |
| [ColoRadar+](https://arpg.colorado.edu/coloradarplus/)<br>2025 · 项目主页 | 毫米波雷达＋IMU＋RGB-D；完整通道待核 | 官方称改进里程计参考；生成方法与逐序列覆盖待核 | 空间较大 |
| [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2)<br>2025 · IJRR | LiDAR、双目相机、双目事件相机、IMU、GNSS/INS、轮速 / 腿部运动学 | 全站仪（手持、四足）/ RTK-INS（车辆）+ 彩色点云地图 | 空间较大 |
| [GEODE](https://thisparticle.github.io/geode/)<br>2025 · IJRR | 三种不同 LiDAR（VLP-16、OS1-64、Livox Avia）、双目、IMU | 动捕 / 全站仪 / RTK-INS / 地图定位（按场景） | 空间较大 |
| [SNAIL Radar](https://snail-radar.github.io)<br>2025 · IJRR | Oculii Eagle 与 Continental ARS548 两款 4D 雷达、Hesai XT32、ZED2i、MTi3DK IMU、Bynav X36D GNSS/INS | 地面激光扫描（TLS）地图上的 LIO 定位，覆盖起止段；全程另有融合轨迹 | 空间较大 |
| [MCD](https://mcdviral.github.io/)<br>2024 · CVPR | 旋转式 Ouster LiDAR、非重复式 Livox LiDAR、相机、IMU、UWB | 在测绘级先验地图上配准的连续时间真值 | 空间较大 |
| [S3E](https://github.com/PengYu-Team/S3E)<br>2024 · arXiv | 360° LiDAR、双目、IMU、UWB 相对测距 | 双天线 RTK（室外）/ 动捕起止点（室内） | 空间较大 |
| [SubT-MRS](https://superodometry.com/datasets)<br>2024 · CVPR | LiDAR、鱼眼相机、IMU、热红外 | FARO 扫描先验地图配准 + 多源融合 | 空间较大 |
| [NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM)<br>2023 · ITSC | Oculii Eagle 4D 雷达、iRay 热红外、Livox Horizon、网络相机、VN-100 IMU、u-blox F9P RTK | R2LIVE 里程计，再用 RTK（仅汽车序列）与回环做位姿图优化 | 空间较大 |
| [GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset)<br>2022 · T-RO（GVINS） | VI-Sensor 双目（MT9V034）、ADIS16448 IMU、u-blox ZED-F9P 原始 GNSS 观测 | 同一台 ZED-F9P 的 RTK 解（开阔处标称 1 cm） | 常用 |
| [OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision)<br>2022 · IROS | 毫米波雷达、LWIR热像、RGB-D、激光、IMU | UAV用Vicon；UGV用轮速、手持用A-LOAM伪GT；原仓库404。 | 空间较大 |
| [MVSEC](https://daniilidis-group.github.io/mvsec/)<br>2018 · RA-L | 双目事件相机（DAVIS）、LiDAR、IMU、GPS | 动捕 / LiDAR 里程计 | 常用 |
| [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html)<br>2017 · IJRR | 单目事件＋灰度帧＋IMU；另有仿真 | 手持序列公开6DoF动捕；滑台与合成另列 | 常用 |

</details>

<details>
<summary><strong>水下 / 水面</strong> · 2</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [AquaTriV](https://github.com/Water-Scanner/AquaTriV-Kit)<br>2026 · GitHub | 单目与双目相机、事件相机、3D 激光扫描仪、IMU、DVL 声学传感器、压力传感器 | 室内为动作捕捉系统（MCS），室外为 INS + Colmap（OpenGT）的连续 6-DoF 定位真值；稠密建图真值来自毫米级 3D 激光重建 | 空间较大 |
| [AQUALOC](https://www.lirmm.fr/aqualoc/)<br>2019 · IJRR | 灰度相机、IMU/磁力计、压力/深度、传感器温度 | COLMAP离线参考并以深度定尺度；非外部GT且只覆盖抽样帧。 | 空间较大 |

</details>

<details>
<summary><strong>仿真</strong> · 3</summary>

| 数据集 | 传感器 | 轨迹参考 | 饱和度 |
|---|---|---|---|
| [TartanAir](https://theairlab.org/tartanair-dataset/)<br>2020 · IROS | 双目、深度、光流、分割（仿真） | 仿真真值 | 常用 |
| [Replica](https://github.com/facebookresearch/Replica-Dataset)<br>2019 · arXiv | 渲染RGB＋深度 | 渲染轨迹即真值；另可评重建 | 已饱和 |
| [ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html)<br>2014 · ICRA | 合成RGB与深度 | 公开逐帧仿真6DoF位姿；客厅另有表面GT | 已饱和 |

</details>
<!-- datasets:end -->

饱和度反映我们对研究空间的判断。**已饱和**的基准适合复现和对照，**常用**的基准仍有开放问题，**空间较大**的条目多为新数据或具有挑战性的场景。

## 评测指南

同样是 0.1 m 的绝对轨迹误差（ATE），动捕、RTK 和地图配准提供的参考精度可能差别很大。先确认参考轨迹测到了什么，再选指标。

| 参考轨迹 | 评测方法 | 典型例子 |
| --- | --- | --- |
| 只覆盖首尾 | 按官方协议计算累计漂移，避免报告全程 ATE。 | TUM-VI 长序列、TUM-VIE、TUM monoVO |
| 只有位置或稀疏控制点 | 补偿杆臂，报告位置误差、控制点数量和评分规则。 | NTU VIRAL、Hilti 2021–2023、MARS-LVIG |
| 只有平面位姿 | 将估计投影到 SE(2)，评测 x、y 和航向。 | Oxford Radar RobotCar |
| 与算法共用输入 | 说明依赖关系，尽量用独立动捕或全站仪交叉验证。 | NCLT、Newer College、MCD |
| 缺少轨迹参考或来源不明 | 统计失败率、回环端点误差或地图一致性，注明依据。 | FAST-LIVO2、DSEC、ColoRadar+、R3LIVE |

<details>
<summary><strong>指标与对齐</strong> · ATE、RPE、SE(3) 和 Sim(3)</summary>

- **ATE** 通常取对齐后逐点位置误差的均方根，反映全局一致性，受回环影响较大。
- **RPE 与 KITTI 相对漂移** 比较固定时间或距离内的相对运动，适合评估局部漂移。
- **轨迹对齐** 通常对双目、LiDAR 和 VIO 使用 SE(3)。单目轨迹的尺度未知时用 Sim(3)，另行报告尺度漂移。
- **单独评测里程计** 时关闭回环和全局优化。可用 [evo](https://github.com/MichaelGrupp/evo) 对齐轨迹、计算 ATE 和 RPE。Hilti、Boreas、KITTI 等基准以各自的官方协议为准。

</details>

<details>
<summary><strong>实验设置</strong> · 输入与参考是否独立、数据版本、坐标系和时间同步</summary>

- **参考来源**　地图配准或 SLAM 优化可能用到被测算法的同一批点云、IMU 或图像。除上表所列，还应检查 SubT-MRS、KITTI-360、i2Nav-Robot 室内序列和 Backpack2025。
- **输入处理**　View of Delft 的雷达点云含自车运动补偿，优先查看原始速度字段。Boreas 使用 `imu_raw.csv`，排除后处理的 `imu.csv`。对 FusionPortableV2、i2Nav-Robot 和 Backpack2025，检查 GNSS 输入与 RTK 参考是否同源。
- **版本与硬件**　记录具体版本和序列名。区分 M2DGR 与 M3DGR、Boreas 与 Boreas-RT、ColoRadar 与 ColoRadar+、FusionPortable 2022 与 V2，以及 Hilti 各届数据。还要区分 Newer College 2020 与 2021 扩展、i2Nav-Robot（2025）与 IC-GVINS Robot（2022）。
- **时空对齐**　将两条轨迹变换到同一传感器原点和坐标轴，按时间戳插值，并检查时钟偏差。可对照 NTU VIRAL、Hilti 2023、DSEC、UrbanNav、BotanicGarden、i2Nav-Robot、Backpack2025 和 IC-GVINS Robot 的说明。

</details>

## 添加或修改数据集

- **推荐新数据集**　在[网站首页](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh)选择「提交新数据集或纠错」，填写名称和官方主页或论文链接。
- **纠正已有条目**　在数据集专页选择「纠正此条目」，表单会自动选中当前数据集。

点击「前往 GitHub 确认」，登录后核对标题和正文，提交公开的 [Issue](https://github.com/Junhui-Lei/slam-dataset-atlas/issues)。也可以点「复制内容」保存草稿。

<details>
<summary><strong>通过 Pull Request 修改目录</strong></summary>

1. 新增条目时，复制[数据集模板](data/datasets/_template.yml)，文件名用小写字母和连字符，如 `data/datasets/my-dataset.yml`。
2. 填写必填字段，删除留空的可选段。在 [data/en.yml](data/en.yml) 添加译文，如 `"室内长廊": "Indoor corridor"`。相同原文共用译文，缺少译文时显示原文。
3. 把 [data/site.yml](data/site.yml) 的 `updated` 设为更新月份（YYYY-MM）。如需下载外链图片，运行 `python scripts/fetch_images.py my-dataset`。
4. 运行 `python scripts/build.py` 校验数据，更新两份 README 的目录和 `data/site.json`。
5. 一并提交 YAML、图片、`data/site.json`、`README.md` 和 `README.en.md`。

在 [data/site.yml](data/site.yml) 中维护传感器标签、平台和代表数据集列表（`tour`）。在 [data/directions.yml](data/directions.yml) 中维护研究方向。

</details>

## 本地预览与维护

<details>
<summary><strong>本地预览与离线单文件</strong></summary>

```bash
pip install -r requirements.txt
python scripts/build.py
python -m http.server -d _site 8000
```

打开[本地预览](http://localhost:8000/?lang=zh)。页面通过 HTTP 读取 `data/site.json`。如需双击打开或离线分享，使用内嵌数据、样式和脚本的 `_site/standalone.html`。运行 `python scripts/build.py --embed-images` 可将本地图片一并嵌入。

</details>

<details>
<summary><strong>每周检索新数据集</strong></summary>

[Discover SLAM datasets](https://github.com/Junhui-Lei/slam-dataset-atlas/actions/workflows/discover.yml) 每周一 UTC 00:17（北京时间 08:17，日本时间 09:17）检索最近 14 天的 arXiv 论文和 GitHub 新仓库。两周的检索窗口让前一周尚未被索引的条目有机会出现在下次结果里。

1. 在 [Actions secrets](https://github.com/Junhui-Lei/slam-dataset-atlas/settings/secrets/actions) 添加仓库密钥 `DEEPSEEK_API_KEY`。只填写密钥原文。
2. 在 [Actions 设置](https://github.com/Junhui-Lei/slam-dataset-atlas/settings/actions) 的 **Workflow permissions** 下启用 **Allow GitHub Actions to create and approve pull requests**。工作流只创建 PR，合并由维护者决定。
3. 在 **Actions → Discover SLAM datasets → Run workflow** 选择 `main` 可立即运行。勾选仅检索或未设置密钥时，只在运行摘要中列出检索线索，跳过模型调用和 PR。

[检索脚本](scripts/discover.py) 按顺序查询两个来源。

- **arXiv** 按提交时间从新到旧取最多 100 篇。标题需含 `dataset`、`data set` 或 `benchmark`，摘要需含 `SLAM`、`odometry`、`visual localization` 或 `lidar localization`。摘要和备注没有外部链接的论文只列在运行摘要里。
- **GitHub** 在新仓库的名称、简介和主题中搜索 `SLAM dataset` 和 `odometry dataset`。每组按星数取前 50 个，排除复刻和已归档仓库。

脚本按项目链接、论文和名称去重，也会检查待审 PR 中的数据集文件名。每次最多调用 DeepSeek 20 次，按 API 用量计费。模型从论文摘要和备注，或仓库简介及 README 前 7,000 个字符中整理双语条目。入口链接必须来自检索结果，实际下载情况需人工核实。通过校验后，同批新增条目、译文、中英文 README 总表和站点索引一起提交到候选分支。没有新增时不创建 PR。

如果候选分支已推送但创建 PR 失败，在运行摘要中找到分支名。修复权限后，手动运行时选择该 `datasets/weekly-…` 分支并取消勾选“仅检索”。工作流会校验已有数据并尝试创建 PR，无需再次调用 DeepSeek。向候选分支推送修改也会触发这项检查。已有 PR 时会沿用原 PR。

本地可用 `python scripts/discover.py --dry-run` 只检索。设置环境变量 `DEEPSEEK_API_KEY` 后，运行 `python scripts/discover.py --days 14 --limit 20` 将候选写入工作区，再运行构建脚本更新索引。定时频率和调用上限在 `.github/workflows/discover.yml` 中配置。

</details>

<details>
<summary><strong>在 PR 里选择要收录的数据集 · /keep</strong></summary>

候选默认全部保留。要只收录第 2 和第 3 项，在每周 PR 的 **Conversation** 页底部新发一条评论，单独写一行 `/keep 2 3`。编号见 PR 正文。只有具备仓库写入权限的人可以筛选。

机器人会在原分支同步条目、译文、中英文总表和网站索引，更新 PR 正文并回复。无需重新检索或调用 DeepSeek。编号始终不变，每次都要列出要保留的全部编号。例如改发 `/keep 1 3` 会从首次提交恢复第 1 项，并移除第 2 项。请新发评论，编辑旧评论不会触发更新。编号无效时整条指令不生效。全部放弃时可直接关闭 PR。

等机器人回复后，在 **Files changed** 确认最终变更。请打开原始链接，确认数据可获取，核对年份、许可、传感器、真值覆盖范围和译文。年份默认取论文首次提交年或仓库创建年，饱和度默认标为“空间较大”。如需编辑，选好后修改候选分支的 YAML 并重新运行 `python scripts/build.py`。维护者合并到 `main` 后网站才会发布。

</details>

<details>
<summary><strong>目录结构与网站发布</strong></summary>

| 路径 | 内容 |
| --- | --- |
| [index.html](index.html) | 网页结构和双语文案 |
| [assets/](assets/) | 页面样式、交互逻辑和 README 题图 |
| [data/datasets/](data/datasets/) | 数据集条目与模板，每个数据集一个 YAML 文件 |
| [data/directions.yml](data/directions.yml) | 研究方向 |
| [data/frameworks.yml](data/frameworks.yml) | 开源 LIO 框架自带的记录 |
| [data/site.yml](data/site.yml) | 更新月份、传感器标签、平台、饱和度和代表数据集 |
| [data/en.yml](data/en.yml) | 目录的英文译文 |
| [data/site.json](data/site.json) | 构建脚本生成的网站索引 |
| [docs/](docs/) | 中英文研究问题与实验思路 |
| [images/](images/) | 论文和项目页配图 |
| [scripts/](scripts/) | 校验、构建、数据集检索和图片下载 |
| [.github/workflows/](.github/workflows/) | 每周检索与 GitHub Pages 发布 |

从 `main` 根目录发布时，GitHub Pages 读取已提交的索引。如需同时发布离线单文件，请在 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。

</details>

## 说明与许可

- **数据来源**　条目依据论文与官方项目页整理，数据文件由原作者提供。我们未逐包验证下载。序列、标定、同步、参考覆盖和许可请查阅官方文档。
- **统计口径**　被引次数来自 OpenAlex，通常低于 Google Scholar。GitHub Star 反映统计当天的数值，部分仓库收录的是配套工具。
- **致谢**　分类和目录参考了 [youngguncho/awesome-slam-datasets](https://github.com/youngguncho/awesome-slam-datasets)。

[MIT 许可](LICENSE) · [返回研究问题 ↑](#按研究问题)
