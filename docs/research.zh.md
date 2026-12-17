# 按研究问题选数据集

**[打开数据集网站 ↗](https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh#catalog)** · [研究问题索引](../README.md#按研究问题) · [English](research.en.md)

★ 表示 2024–2026 年间，至少两篇研究不同算法的论文用过该数据集。下方链接指向论文或项目的官方页面。

## 激光配准退化

长廊与隧道中的点云配准可能沿通道方向滑动，单平面也难以约束平面内的平移。GEODE 标出了楼梯、隧道、水面和越野等场景，还能在相近环境下对比不同的 LiDAR 扫描方式。

**可以试试**　用配准 Hessian 的特征值识别弱约束方向。对比全程融合和仅在退化方向引入相机或 IMU 约束的效果。

**数据集**　[GEODE](https://thisparticle.github.io/geode/) ★、[Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[SubT-MRS](https://superodometry.com/datasets)、[FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2)、[R3LIVE](https://github.com/ziv-lin/r3live_dataset)、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[M2DGR](https://sjtu-visys.github.io/M2DGR/) ★、[BotanicGarden](https://github.com/robot-pesg/BotanicGarden)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)

## 跨季节定位

天气、季节和施工都会改变同一地点的外观与几何结构。NCLT 在 15 个月内对同一校园采集了 27 次，适合研究地图复用和多次采集的地图合并。

**可以试试**　固定一次采集用来建图，逐步增大查询序列与建图日期的间隔。哪些特征在季节变化后仍然可靠？

**数据集**　[NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/)、[Boreas](https://www.boreas.utias.utoronto.ca/) ★、[UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/)、[MulRan](https://sites.google.com/view/mulran-pr) ★、[HeLiPR](https://sites.google.com/view/heliprdataset)、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[MCD](https://mcdviral.github.io/)、[Kimera-Multi](https://github.com/MIT-SPARK/Kimera-Multi-Data)

## 雨雪与低能见度

雨雪、烟尘和黑暗会影响相机或 LiDAR。毫米波雷达在部分恶劣条件下仍能工作，但要处理噪声和较低的空间分辨率。热红外相机能在黑暗中成像。Boreas 提供四季数据、开发工具和里程计榜单。

**可以试试**　在相近路段对比雨雪前后的误差，再单独测试多普勒速度约束对自车运动估计的贡献。

**数据集**　[Boreas](https://www.boreas.utias.utoronto.ca/) ★、[Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) ★、[MulRan](https://sites.google.com/view/mulran-pr) ★、[ColoRadar](https://arpg.colorado.edu/coloradar/)、[ColoRadar+](https://arpg.colorado.edu/coloradarplus/)、[View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/)、[OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision)、[M2DGR](https://sjtu-visys.github.io/M2DGR/) ★、[SubT-MRS](https://superodometry.com/datasets)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM)、[SNAIL Radar](https://snail-radar.github.io)、[GaRLILEO](https://garlileo.github.io/GaRLILEO/)

## 事件相机

快速运动会引起图像模糊，明暗切换也会造成过曝或欠曝。事件相机以较低延迟记录亮度变化。RPG Event-Camera 的手持序列带有动捕参考，文件较小，适合熟悉事件数据。

**可以试试**　将事件流与 IMU 紧耦合，按角速度和光照变化分组。事件流在哪些条件下比图像帧更能维持跟踪？

**数据集**　[RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html)、[TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset)、[UZH-FPV](https://fpv.ifi.uzh.ch/)、[MVSEC](https://daniilidis-group.github.io/mvsec/)、[DSEC](https://dsec.ifi.uzh.ch/)、[VECtor](https://star-datasets.github.io/vector/)、[CEAR](https://daroslab.github.io/cear/)

## 城市峡谷

高楼遮挡和多径反射会让 GNSS 定位跳变，进入隧道后还可能失去卫星信号。UrbanNav 提供 RINEX 原始观测和 GNSS/INS 参考轨迹。

**可以试试**　对比紧耦合与松耦合，分别统计进入遮挡区、剔除多径观测以及信号恢复后的误差。

**数据集**　[UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset)、[UrbanLoco](https://github.com/weisongwen/UrbanLoco)、[Complex Urban](https://sites.google.com/view/complex-urban-dataset)、[MARS-LVIG](https://mars.hku.hk/dataset.html) ★、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)、[IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)、[GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset)、[GICI Dataset](https://github.com/chichengcn/gici-open-dataset)

## 跨平台泛化

手持、四足、车载和无人机的运动方式不同。FusionPortableV2 将同一套传感器装在四类平台上，便于研究运动方式的影响。旋转式、非重复扫描和 FMCW LiDAR 也各有采样特点。

**可以试试**　固定参数更换平台，记录哪些参数必须重调。再固定平台，更换 LiDAR，单独比较扫描方式的影响。

**数据集**　[FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/)、[FusionPortable 2022](https://fusionportable.github.io/dataset/fusionportable/)、[GEODE](https://thisparticle.github.io/geode/) ★、[HeLiPR](https://sites.google.com/view/heliprdataset)、[SubT-MRS](https://superodometry.com/datasets)、[MCD](https://mcdviral.github.io/)、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[MVSEC](https://daniilidis-group.github.io/mvsec/)、[GrandTour](https://grand-tour.leggedrobotics.com/)

## 辅助传感器

气压和水压可约束垂直运动，UWB 提供到锚点的距离，轮速可约束平面速度。用 ADVIO 研究手机在楼梯和电梯里的高度变化，用 FoMo 研究森林越野，用 AQUALOC 研究水下压力测量。

**可以试试**　分别移除一种辅助测量，比较主传感器退化期间的误差。气压计的慢变偏差能否在线估计？

**数据集**　[ADVIO](https://github.com/AaltoVision/ADVIO)、[FoMo](https://fomo.norlab.ulaval.ca)、[AQUALOC](https://www.lirmm.fr/aqualoc/)、[NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★、[MCD](https://mcdviral.github.io/)、[Complex Urban](https://sites.google.com/view/complex-urban-dataset)、[NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Boreas](https://www.boreas.utias.utoronto.ca/) ★、[M3DGR](https://github.com/sjtuyinjie/M3DGR)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[UTIL](https://utiasdsl.github.io/util-uwb-dataset/)、[GrandTour](https://grand-tour.leggedrobotics.com/)、[Leg-KILO](https://github.com/ouguangjun/legkilo-dataset)、[LIKO](https://github.com/Mr-Zqr/LIKO)、[KILVO](https://github.com/JixinGao/KILVO)、[HR²-KILO](https://github.com/JixinGao/HR2-KILO)、[SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry)

## 手持视觉惯性里程计

消费级相机的卷帘快门、IMU 噪声和行人的步态都会影响视觉惯性里程计（VIO）。TUM-VI 提供硬件同步和光度标定，适合作为受控的手持基准，再与手机数据对照。

**可以试试**　先用已知同步的序列测试时间偏差估计，再在手机数据上评估卷帘快门读出时间的影响。

**数据集**　[ADVIO](https://github.com/AaltoVision/ADVIO)、[TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset)、[PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/)、[Hilti–Trimble–Oxford 2026](https://hilti-challenge.com/dataset-2026)、[ScanNet](http://www.scan-net.org) ★

## 视觉里程计泛化

学习式视觉里程计（VO）需要适应训练时没见过的相机、场景和运动方式。TartanAir 提供多种仿真环境、天气和光照，可用于构造训练集。

**可以试试**　每次只改变一个因素。记录模型直接迁移到真实数据时的误差，再测量需要多少真实数据微调才能缩小差距。

**数据集**　[TartanAir](https://theairlab.org/tartanair-dataset/)、[KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php) ★、[KITTI-360](https://www.cvlibs.net/datasets/kitti-360/)、[EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★、[TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★、[TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset)

## 神经稠密建图

神经辐射场（NeRF）和三维高斯泼溅（3DGS）可以同时用于跟踪和稠密重建。Replica 可用渲染时设定的相机位姿评测跟踪，也有场景网格可评测重建。真实序列还能暴露传感器噪声与参考误差。

**可以试试**　固定输入轨迹和场景，对比两种地图表示的跟踪、渲染和重建结果。场景扩大后，显存和帧率怎样变化？

**数据集**　[Replica](https://github.com/facebookresearch/Replica-Dataset) ★、[ScanNet](http://www.scan-net.org) ★、[TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★、[ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html)

## 无人机里程计

无人机振动大，姿态变化快。高空下视时，远处特征可能集中在近似平面上。许多开源 VIO 系统提供 EuRoC MAV 的配置，适合先验证实现。

**可以试试**　在 EuRoC MAV 上确认基线后，再用有不同飞行高度和下视视角的序列，分析高度对尺度与旋转可观性的影响。

**数据集**　[EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★、[UZH-FPV](https://fpv.ifi.uzh.ch/)、[NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★、[MARS-LVIG](https://mars.hku.hk/dataset.html) ★、[MVSEC](https://daniilidis-group.github.io/mvsec/)

## 轨迹评测

参考轨迹的误差可能超过两种算法之间的差距。要确认参考来源、覆盖区间以及它与被测算法是否使用了相同输入。NTU VIRAL 的官方教程说明了怎样把机体轨迹转换到激光跟踪仪测量的棱镜位置。

**可以试试**　改变对齐方式和评测区间，观察算法排名是否变化。若参考只测量位置，单独评估杆臂补偿对位置误差的影响。

**数据集**　[NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★、[Hilti 2021](https://hilti-challenge.com/dataset-2021)、[Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★、[Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html)、[NCLT](https://robots.engin.umich.edu/nclt/index.html)、[Newer College](https://ori-drs.github.io/newer-college-dataset/) ★、[MCD](https://mcdviral.github.io/)、[TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset)、[FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2)、[DSEC](https://dsec.ifi.uzh.ch/)、[View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/)、[i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)、[Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)、[IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)

[↑ 返回研究问题索引](../README.md#按研究问题)
