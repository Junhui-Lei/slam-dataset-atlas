[![SLAM Dataset Atlas · Open the interactive website](assets/atlas.svg)](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en)

<h1 align="center">
  <a href="https://junhui-lei.github.io/slam-dataset-atlas/?lang=en">Visit the website ↗</a>
</h1>

<p align="center">
  <a href="https://junhui-lei.github.io/slam-dataset-atlas/">junhui-lei.github.io/slam-dataset-atlas/</a>
</p>

<p align="center">
  Filter SLAM and odometry datasets by topic, sensor and platform. Compare trajectory references and evaluation methods.
</p>

<p align="center">
  <a href="https://junhui-lei.github.io/slam-dataset-atlas/?lang=zh"><strong>中文网站 ↗</strong></a> ·
  <a href="README.md">中文版</a> ·
  <a href="#dataset-catalog">Catalog</a> ·
  <a href="#evaluation-guide">Metrics</a> ·
  <a href="#add-or-update-a-dataset">Edit</a>
</p>

## Research questions

Choose a topic for more experiments or a dataset name for its profile.

| Research topic | Where to start |
| --- | --- |
| [LiDAR degeneracy](docs/research.en.md#lidar-degeneracy) | **[GEODE](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=GEODE)** · Compare drift along a tunnel across LiDAR scan patterns. |
| [Long-term maps](docs/research.en.md#long-term-localization) | **[NCLT](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=NCLT)** · Build one map and track relocalization success by month. |
| [Poor visibility](docs/research.en.md#poor-visibility) | **[Boreas](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=Boreas)** · Compare radar and LiDAR odometry on clear and snowy runs. |
| [Event cameras](docs/research.en.md#event-cameras) | **[RPG Event-Camera](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=RPG%20Event-Camera)** · Compare events and frames during fast rotations. |
| [Urban GNSS](docs/research.en.md#urban-gnss) | **[UrbanNav](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=UrbanNav)** · Compare fusion with raw GNSS observations and position fixes. |
| [Multiple platforms](docs/research.en.md#cross-platform-transfer) | **[FusionPortableV2](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=FusionPortableV2)** · Use one configuration on a handheld rig, a quadruped and a car. |
| [Auxiliary sensors](docs/research.en.md#auxiliary-sensors) | **[ADVIO](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=ADVIO)** · Test a phone barometer on elevator rides. |
| [Handheld VIO](docs/research.en.md#handheld-vio) | **[TUM-VI](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=TUM-VI)** · Vary the camera–IMU time offset and measure drift. |
| [Learned odometry](docs/research.en.md#learned-odometry) | **[TartanAir](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=TartanAir)** · Train in simulation, then test on real data without tuning. |
| [Neural mapping](docs/research.en.md#neural-mapping) | **[Replica](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=Replica)** · Compare NeRF and 3DGS tracking, geometry and memory use. |
| [Aerial odometry](docs/research.en.md#aerial-odometry) | **[EuRoC MAV](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=EuRoC%20MAV)** · Start in the Vicon rooms, then test in the machine hall. |
| [Evaluation](docs/research.en.md#trajectory-evaluation) | **[NTU VIRAL](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=NTU%20VIRAL)** · Measure how the IMU-to-prism offset affects position error. |

## Dataset catalog

[Search the atlas](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#catalog) in English or Chinese. Filter by topic, sensor, platform and saturation. Sort by year, citations or GitHub stars. Check **Multiple platforms** for datasets recorded on several rigs.

<!-- datasets:start -->
**79 datasets** · Newest first within each platform. Dataset names link to official sources.

<details>
<summary><strong>Car</strong> · 18</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [SPECTRA](https://litis-spectra.univ-rouen.fr/)<br>2026 · arXiv | Stereo event cameras, stereo RGB cameras, 32-beam LiDAR, RTK-aided GNSS/INS | Per-sequence trajectory anchored to GNSS/INS; depth frames provide measured LiDAR sparse ground truth, dense depth maps, per-pixel support maps, moving-object layers, and stereo disparity | Room to improve |
| [HeRCULES](https://sites.google.com/view/herculesdataset)<br>2025 · ICRA | Continental ARS548 4D radar, Navtech RAS6 scanning radar, Aeva FMCW LiDAR, stereo, IMU, RTK-GPS | RTK-GPS/INS poses per sensor | Room to improve |
| [HeLiPR](https://sites.google.com/view/heliprdataset)<br>2024 · IJRR | Ouster 128-beam, Velodyne 16-beam, Livox Avia, Aeva FMCW LiDAR | Global UTM poses per LiDAR | Room to improve |
| [Boreas](https://www.boreas.utias.utoronto.ca/)<br>2023 · IJRR | 128-beam LiDAR, Navtech radar, camera, Applanix GNSS/INS | Centimeter-level Applanix post-processing | Room to improve |
| [GICI Dataset](https://github.com/chichengcn/gici-open-dataset)<br>2023 · RA-L (GICI-LIB) | Tersus David30 multi-frequency GNSS, BMI088 IMU, MT9V034 camera, Livox Mid-70 | Joint post-processing of fiber-optic IMU and raw GNSS measurements | Room to improve |
| [KITTI-360](https://www.cvlibs.net/datasets/kitti-360/)<br>2022 · TPAMI | Stereo, dual fisheye, 64-beam and push-broom LiDAR, OXTS GPS/IMU | Joint OXTS, LiDAR and image optimization using shared inputs | Widely used |
| [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/)<br>2022 · RA-L | 4D radar, 64-beam LiDAR, standard monocular stream | RTK-GPS/IMU/wheel fusion. Radar compensation risks reference leakage. | Room to improve |
| [DSEC](https://dsec.ifi.uzh.ch/)<br>2021 · RA-L | Stereo events, stereo RGB, LiDAR, RTK-GNSS | Disparity and optical flow | Widely used |
| [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset)<br>2021 · ION GNSS+ | Raw multi-receiver GNSS, LiDAR, cameras, IMU | NovAtel SPAN-CPT RTK/INS | Room to improve |
| [4Seasons](https://cvg.cit.tum.de/data/datasets/4seasons-dataset)<br>2020 · GCPR | Stereo cameras, IMU, RTK-GNSS | Centimeter-level RTK-GNSS and visual–inertial fusion | Room to improve |
| [MulRan](https://sites.google.com/view/mulran-pr)<br>2020 · ICRA | 64-beam LiDAR, Navtech radar, GPS | Baseline optimized with GPS and LiDAR registration | Widely used |
| [Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/)<br>2020 · ICRA | Navtech radar, LiDAR, cameras, GPS/INS | Optimized radar odometry + GPS/INS | Widely used |
| [UrbanLoco](https://github.com/weisongwen/UrbanLoco)<br>2020 · ICRA | LiDAR, cameras, IMU, GNSS observations and fixes | SPAN-CPT RTK-GNSS/INS, check accuracy during outages | Widely used |
| [UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/)<br>2020 · IROS | Multiple LiDARs, cameras, radar, IMU and GNSS by run | GPS-RTK positions on selected intervals | Widely used |
| [KAIST Complex Urban](https://sites.google.com/view/complex-urban-dataset)<br>2019 · IJRR | Two 16-beam LiDARs, 2D LiDAR, stereo, IMU, fiber-optic gyro, VRS-GPS, wheel speed | VRS-GPS, fiber-optic gyro and SLAM fusion | Widely used |
| [SemanticKITTI](http://www.semantic-kitti.org/)<br>2019 · ICCV | 64-beam LiDAR | Per-point semantic labels | Widely used |
| [Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/)<br>2017 · IJRR | Multiple cameras, 2D / 3D LiDAR, GPS/INS | GPS/INS, RTK added in 2020 | Widely used |
| [KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php)<br>2012 · CVPR | Grayscale and color stereo + LiDAR | Public poses for 00–10, withheld for 11–21 | Saturated |

</details>

<details>
<summary><strong>UAV</strong> · 5</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [MARS-LVIG](https://mars.hku.hk/dataset.html)<br>2024 · IJRR | Livox solid-state LiDAR, global-shutter camera, IMU, raw GNSS | Onboard RTK and post-processed DJI L1 map | Room to improve |
| [UTIL](https://utiasdsl.github.io/util-uwb-dataset/)<br>2024 · IJRR | Decawave DWM1000 UWB (TDOA2 / TDOA3), IMU, optical flow, ToF altitude | Vicon at 200 Hz, millimeter accuracy | Room to improve |
| [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/)<br>2022 · IJRR | Two 16-beam Ouster LiDARs, stereo, IMU, UWB | Leica laser tracker | Widely used |
| [UZH-FPV](https://fpv.ifi.uzh.ch/)<br>2019 · ICRA | Event camera, stereo cameras, IMU | Leica total station | Widely used |
| [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/)<br>2016 · IJRR | Grayscale stereo + IMU | Aligned trajectories from Vicon 6DoF or Leica 3D positions | Saturated |

</details>

<details>
<summary><strong>Ground robot</strong> · 8</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [FoMo](https://fomo.norlab.ulaval.ca)<br>2026 · IJRR | Two LiDARs, Navtech radar, stereo and monocular cameras, two IMUs, three GNSS receivers, barometer, microphones, wheel speed | PPK with three onboard GNSS receivers and base, position only | Room to improve |
| [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot)<br>2025 · arXiv | Stereo, dual LiDAR, IMU, 4D radar, GNSS fixes, wheel speed and steering | Outdoor GNSS/INS, indoor AT128 map matching and INS sharing LiDAR inputs | Room to improve |
| [M3DGR](https://github.com/sjtuyinjie/M3DGR)<br>2025 · arXiv | RGB-D, panorama, Livox Avia + MID360, IMU, wheel speed, GNSS / RTK | Outdoor RTK / indoor OptiTrack | Room to improve |
| [BotanicGarden](https://github.com/robot-pesg/BotanicGarden)<br>2024 · RA-L | LiDAR, stereo, IMU, wheel speed | TLS map localization, 0.6–2.3 cm | Room to improve |
| [Kimera-Multi Data](https://github.com/MIT-SPARK/Kimera-Multi-Data)<br>2023 · IROS | RealSense D455 (RGB-D, infrared stereo, IMU), Velodyne VLP-16 / Ouster OS1-64, wheel odometry | LiDAR SLAM map with indoor total station or outdoor differential GPS, then LOCUS 2.0 localization | Room to improve |
| [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)<br>2022 · RA-L | Monocular camera, ADIS16465 IMU, GNSS-RTK fixes | Navigation-grade GNSS/INS. Check outages and file coverage. | Widely used |
| [M2DGR](https://github.com/SJTU-ViSYS/M2DGR)<br>2022 · RA-L | Six fisheyes, sky camera, infrared, event camera, VI-Sensor, 32-beam LiDAR, IMU, GNSS, RTK | Motion capture, laser tracker and RTK | Widely used |
| [NCLT](https://robots.engin.umich.edu/nclt/)<br>2016 · IJRR | 32-beam LiDAR, panoramic camera, IMU, RTK-GNSS, wheel speed | LiDAR SLAM fused with RTK | Widely used |

</details>

<details>
<summary><strong>Quadruped</strong> · 4</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [GaRLILEO Dataset](https://garlileo.github.io/GaRLILEO/)<br>2026 · IJRR (GaRLILEO) | TI IWR1843 radar, MicroStrain 3DM-GV7 IMU, Spot joints and feet, Ouster OS1-32 for reference only | LiDAR localization in a Leica RTC360 survey map or Vicon | Room to improve |
| [GrandTour](https://grand-tour.leggedrobotics.com/)<br>2026 · IJRR | Livox Mid-360, Hesai XT32, VLP-16, 10 cameras, 6 depth cameras, multiple IMUs, NovAtel CPT7 GNSS/INS and joint states | Holistic Fusion factor graph combining Leica total station, dual-antenna RTK-GNSS/INS and IMU | Room to improve |
| [CEAR](https://daroslab.github.io/cear/)<br>2024 · RA-L | DAVIS346 / DVXplorer Lite events, RealSense D455, VLP-16, VN-100 IMU, 12 encoders | OptiTrack in the capture room, Faster-LIO elsewhere | Room to improve |
| [Leg-KILO Dataset](https://github.com/ouguangjun/legkilo-dataset)<br>2024 · RA-L (Leg-KILO) | Velodyne VLP-16, Go1 IMU, 12 encoders and foot force sensors | Prior map or offline optimization such as GR-Fusion. Closure error on corridor and slope. | Room to improve |

</details>

<details>
<summary><strong>Humanoid / biped</strong> · 4</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [KILVO Dataset](https://github.com/JixinGao/KILVO)<br>2026 · TMECH (KILVO) | Head-mounted Livox Mid-360 and IMU, RealSense D455, Hikvision industrial camera, leg kinematics | Manually measured endpoint displacement only | Room to improve |
| [SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry)<br>2026 · arXiv (SSIO) | Pelvis IMU and 29 joints with position, velocity and estimated torque | SuperOdom LiDAR–inertial poses and velocities | Room to improve |
| [HR²-KILO Dataset](https://github.com/JixinGao/HR2-KILO)<br>2025 · RA-L (HR²-KILO) | Livox Mid-360, built-in IMU, leg kinematics | Unspecified in the official README | Room to improve |
| [LIKO Dataset](https://github.com/Mr-Zqr/LIKO)<br>2024 · ICRA (LIKO) | Velodyne VLP-16, Xsens MTi-100, joint encoders, dual six-axis foot force sensors | VICON motion capture | Room to improve |

</details>

<details>
<summary><strong>Handheld / wearable</strong> · 20</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [60GHz Indoor Radio SLAM Dataset](https://github.com/BaiLiping/60GHz_Indoor_Data)<br>2026 · GitHub | 60 GHz mmWave transceivers (Sivers EVK06002, shared clock, 400 MHz bandwidth; delay, arrival/departure azimuth and complex gain) | Trajectory ground truth not stated; surveyed coordinates of 45 receiver positions (survey.csv) and floor geometry are provided | Room to improve |
| [Hilti-Trimble-Oxford](https://hilti-trimble-challenge.com/dataset-2026)<br>2026 · 2026 Challenge, arXiv | Insta360 ONE RS 1-Inch 360 dual fisheye with IMU, LiDAR–inertial SLAM for reference | LiDAR–inertial SLAM transformed to camera frame by joint calibration | Room to improve |
| [Journey Dataset](https://journey.insait.ai)<br>2026 · arXiv | Egocentric video, 360° panoramas, GPS | GPS track covering about 430 km along the route; no higher-accuracy reference trajectory is stated | Room to improve |
| [RTK-SLAM Dataset](https://rtk-slam-dataset.github.io/)<br>2026 · ISPRS Congress 2026 | Livox MID360 with IMU, 2 MP global-shutter camera, UM980 RTK | Static GNSS anchors and Leica TS16 control points, better than 1 cm | Room to improve |
| [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)<br>2025 · RA-L | Dual PandarXT-32, MTi-630 IMU, RTK-GNSS | RTK-anchored dual LiDAR SLAM and offline BA sharing inputs | Room to improve |
| [ENWIDE](https://projects.asl.ethz.ch/datasets/enwide)<br>2024 · ICRA 2024 (COIN-LIO) | Ouster OS0-128 Rev D with built-in IMU | Leica MS60 tracks prism atop LiDAR | Room to improve |
| [ScanNet++](https://scannetpp.mlsg.cit.tum.de/scannetpp/)<br>2023 · ICCV | Laser scanner, interchangeable-lens camera, iPhone RGB-D | Precise laser geometry and semantic labels | Room to improve |
| [WHU-Helmet](https://github.com/kafeiyin00/WHU-HelmetDataset)<br>2023 · IEEE TGRS | Livox Mid-70 or Avia, IMU, global-shutter camera and reference fiber-optic IMU | Fiber-optic IMU with progressive trajectory correction and surveyed checks | Room to improve |
| [ColoRadar](https://arpg.colorado.edu/coloradar/)<br>2022 · IJRR | Dual FMCW radar, 64-beam LiDAR, IMU | Optimized LiDAR/IMU with loops, Vicon on ASPEN only | Room to improve |
| [VECtor](https://star-datasets.github.io/vector/)<br>2022 · RA-L | Stereo events, stereo RGB, RGB-D, LiDAR, IMU | Motion capture for small scenes, FARO map alignment for large scenes | Room to improve |
| [Hilti SLAM Challenge](https://hilti-challenge.com/)<br>2021 · Challenge, RA-L 2023 | LiDAR, multiple cameras, IMU | Millimeter-level survey targets / total station | Room to improve |
| [TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset)<br>2021 · IROS | Stereo events, grayscale stereo, IMU | 120 Hz motion capture, usually at endpoints | Widely used |
| [Newer College](https://ori-drs.github.io/newer-college-dataset/)<br>2020 · IROS | 64-beam Ouster LiDAR, infrared stereo, IMU | Centimeter-level ICP alignment to a Leica survey map | Widely used |
| [Bonn RGB-D Dynamic](https://www.ipb.uni-bonn.de/data/rgbd-dynamic-dataset/)<br>2019 · IROS | RGB-D | Motion capture | Widely used |
| [ADVIO](https://github.com/AaltoVision/ADVIO)<br>2018 · ECCV | RGB, IMU, magnetometer and barometer | 100 Hz poses from IMU and manual position fixes | Widely used |
| [TUM-VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset)<br>2018 · IROS | Stereo fisheye cameras, IMU | Motion capture at endpoints only on long runs | Widely used |
| [PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/)<br>2017 · ICRA | Color and grayscale cameras + 3 IMUs | AprilTag poses, about 10 cm position accuracy | Widely used |
| [ScanNet](http://www.scan-net.org)<br>2017 · CVPR | Consumer RGB + depth | BundleFusion estimates, no independent reference | Widely used |
| [TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset)<br>2016 · arXiv | Photometrically calibrated grayscale monocular camera | Endpoint drift only, with loop closure off | Widely used |
| [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset)<br>2012 · IROS | Kinect RGB-D + accelerometer only | External 100 Hz motion capture, coverage varies | Saturated |

</details>

<details>
<summary><strong>Multiple platforms</strong> · 15</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [CAVERS](https://github.com/spaceuma/cavers)<br>2026 · RA-L | RealSense D435i (RGB-D + IMU), Optris PI640i thermal, Velodyne VLP-16 | 10 OptiTrack cameras at about 120 Hz, millimeter-level with some gaps | Room to improve |
| [MTG](https://github.com/osayed11/MTG)<br>2026 · GitHub | LiDAR, cameras, IMU (ROS 2 recordings with calibration files) | OptiTrack optical motion-capture reference positions covering multi-robot trajectories in all 25 recordings | Room to improve |
| [NeuROAM](https://neufieldrobotics.github.io/NeuROAM/)<br>2026 · arXiv | Stereo cameras, LiDAR, inertial measurements, inter-robot link statistics, shared GNSS-disciplined clock | Ground-truth trajectories in a common frame and 246 manually verified intra- and inter-robot revisits | Room to improve |
| [ColoRadar+](https://arpg.colorado.edu/coloradarplus/)<br>2025 · Project page | Millimeter-wave radar, IMU, RGB-D. Full list unconfirmed. | Improved odometry claimed, method and coverage unconfirmed | Room to improve |
| [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2)<br>2025 · IJRR | LiDAR, stereo, stereo events, IMU, GNSS/INS, wheel speed / leg kinematics | Total station for handheld and quadruped, RTK-INS for vehicles, color maps | Room to improve |
| [GEODE](https://thisparticle.github.io/geode/)<br>2025 · IJRR | VLP-16, OS1-64, Livox Avia, stereo, IMU | Motion capture / total station / RTK-INS / map localization by site | Room to improve |
| [SNAIL Radar](https://snail-radar.github.io)<br>2025 · IJRR | Oculii Eagle and Continental ARS548 4D radars, Hesai XT32, ZED2i, MTi3DK IMU, Bynav X36D GNSS/INS | LIO in a TLS map at endpoints, fused full route | Room to improve |
| [MCD](https://mcdviral.github.io/)<br>2024 · CVPR | Spinning Ouster and non-repetitive Livox LiDARs, cameras, IMU, UWB | Continuous-time alignment to a survey map | Room to improve |
| [S3E](https://github.com/PengYu-Team/S3E)<br>2024 · arXiv | 360° LiDAR, stereo, IMU, inter-robot UWB | Dual-antenna RTK outdoors / motion capture at indoor endpoints | Room to improve |
| [SubT-MRS](https://superodometry.com/datasets)<br>2024 · CVPR | LiDAR, fisheye, IMU, thermal | FARO prior map registration and sensor fusion | Room to improve |
| [NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM)<br>2023 · ITSC | Oculii Eagle 4D radar, iRay thermal, Livox Horizon, webcam, VN-100 IMU, u-blox F9P RTK | R2LIVE optimized with loops and car-only RTK | Room to improve |
| [GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset)<br>2022 · T-RO (GVINS) | VI-Sensor stereo (MT9V034), ADIS16448 IMU, raw u-blox ZED-F9P GNSS | RTK from the same ZED-F9P, nominally 1 cm in open sky | Widely used |
| [OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision)<br>2022 · IROS | Millimeter-wave radar, LWIR, RGB-D, LiDAR, IMU | Vicon for UAV, wheel and A-LOAM proxies elsewhere. Repository returned 404. | Room to improve |
| [MVSEC](https://daniilidis-group.github.io/mvsec/)<br>2018 · RA-L | Stereo DAVIS event cameras, LiDAR, IMU, GPS | Motion capture / LiDAR odometry | Widely used |
| [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html)<br>2017 · IJRR | Monocular events, grayscale frames, IMU and simulation | 6DoF motion capture for handheld runs, separate stage and simulation references | Widely used |

</details>

<details>
<summary><strong>Underwater / surface</strong> · 2</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [AquaTriV](https://github.com/Water-Scanner/AquaTriV-Kit)<br>2026 · GitHub | Monocular and stereo cameras, event camera, 3D laser scanner, IMU, DVL acoustic sensor, pressure sensor | Indoor: motion capture system (MCS); outdoor: INS + Colmap (OpenGT) continuous 6-DoF localization ground truth; dense mapping ground truth from millimeter-level 3D laser reconstruction | Room to improve |
| [AQUALOC](https://www.lirmm.fr/aqualoc/)<br>2019 · IJRR | Grayscale camera, IMU, magnetometer, pressure, depth and sensor temperature | Offline COLMAP poses scaled by depth, sampled frames only | Room to improve |

</details>

<details>
<summary><strong>Simulation</strong> · 3</summary>

| Dataset | Sensors | Trajectory reference | Saturation |
|---|---|---|---|
| [TartanAir](https://theairlab.org/tartanair-dataset/)<br>2020 · IROS | Simulated stereo, depth, flow and segmentation | Simulator ground truth | Widely used |
| [Replica](https://github.com/facebookresearch/Replica-Dataset)<br>2019 · arXiv | Rendered RGB + depth | Exact rendering poses and reference geometry | Saturated |
| [ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html)<br>2014 · ICRA | Synthetic RGB and depth | Per-frame simulated 6DoF poses, plus living room surface | Saturated |

</details>
<!-- datasets:end -->

Saturation reflects our assessment of research opportunities. **Saturated** benchmarks support comparisons with prior work. **Widely used** benchmarks still have open problems. **Room to improve** highlights newer releases or challenging conditions.

## Evaluation guide

An absolute trajectory error (ATE) of 0.1 m means different things with motion capture, RTK and map registration. Check what the reference measures before choosing a metric.

| Reference | What to measure | Examples |
| --- | --- | --- |
| Start and finish only | Follow the endpoint protocol and report accumulated drift. Full-run ATE needs coverage along the route. | Long TUM-VI runs, TUM-VIE, TUM monoVO |
| Positions or sparse targets | Correct for the lever arm. Report position error, target count and scoring rules. | NTU VIRAL, Hilti 2021–2023, MARS-LVIG |
| Planar poses | Project estimates onto SE(2) and evaluate x, y and heading. | Oxford Radar RobotCar |
| Shared inputs | Explain the dependency. Cross-check with independent motion capture or a total station when possible. | NCLT, Newer College, MCD |
| Missing or undocumented trajectories | Report failure rates, loop endpoint error or map consistency. Explain any reference you derive. | FAST-LIVO2, DSEC, ColoRadar+, R3LIVE |

<details>
<summary><strong>Metrics and alignment</strong> · ATE, RPE, SE(3) and Sim(3)</summary>

- **ATE** usually reports the root mean square of position errors after alignment. It measures global consistency and is sensitive to loop closure.
- **Relative pose error (RPE) and KITTI relative drift** compare motion over fixed time or distance intervals. Both reveal local drift.
- **Alignment** usually uses SE(3) for stereo, LiDAR and VIO trajectories with metric scale. Use Sim(3) for monocular trajectories with unknown scale and report scale drift separately.
- **Odometry evaluation** requires disabling loop closure and global optimization to isolate local motion estimation. Use [evo](https://github.com/MichaelGrupp/evo) for alignment, ATE and RPE. Follow official protocols for Hilti, Boreas and KITTI.

</details>

<details>
<summary><strong>Experiment setup</strong> · Shared inputs, data releases, coordinate frames and timing</summary>

- **Reference sources.** Map registration or SLAM optimization may use the same scans, IMU samples or images as your estimator. Also check SubT-MRS, KITTI-360, indoor i2Nav-Robot runs and Backpack2025.
- **Reference leakage.** View of Delft radar points include ego-motion compensation, so inspect the raw velocity fields. Use `imu_raw.csv` on Boreas and exclude the post-processed `imu.csv`. Check whether GNSS inputs share the RTK reference source on FusionPortableV2, i2Nav-Robot and Backpack2025.
- **Release and sequence names.** Hardware and reference methods differ across M2DGR and M3DGR, Boreas and Boreas-RT, ColoRadar and ColoRadar+, FusionPortable 2022 and V2, and the Hilti editions. Also distinguish Newer College 2020 from its 2021 extension and i2Nav-Robot (2025) from IC-GVINS Robot (2022).
- **Coordinate frames and timestamps.** Transform both trajectories to the same sensor origin and axes. Interpolate by time and check clock offsets on sequences without hardware synchronization. Examples include NTU VIRAL, Hilti 2023, DSEC, UrbanNav, BotanicGarden, i2Nav-Robot, Backpack2025 and IC-GVINS Robot.

</details>

## Add or update a dataset

- **New dataset** · Select **Suggest a dataset or correction** on the [homepage](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en). Enter its name and a link to the project website or paper.
- **Correction** · Select **Suggest a correction** on a profile to preselect the dataset.

Select **Review on GitHub**, sign in and check the draft before submitting a public [issue](https://github.com/Junhui-Lei/slam-dataset-atlas/issues). Select **Copy text** to save a draft.

<details>
<summary><strong>Submit a pull request</strong></summary>

1. For a new entry, copy [the template](data/datasets/_template.yml) to a lowercase, hyphenated filename such as `data/datasets/my-dataset.yml`.
2. Fill in the required fields and remove unused optional sections. Add translations to [data/en.yml](data/en.yml), for example `"室内长廊": "Indoor corridor"`. Identical source strings share translations. Missing translations fall back to the source text. Set `updated` in [data/site.yml](data/site.yml) to the current month in `YYYY-MM` format.
3. For remote figures, run `python scripts/fetch_images.py my-dataset` to save local copies under `images/`.
4. Run `python scripts/build.py` to validate the data and refresh both README tables and `data/site.json`.
5. Commit the YAML files, figures, `README.md`, `README.en.md` and `data/site.json` together.

To feature a dataset, add its name to `tour` in `data/site.yml`. Add research topics in `data/directions.yml` and sensor tags or platforms in `data/site.yml`.

</details>

## Preview and maintenance

<details>
<summary><strong>Local preview and offline use</strong></summary>

```bash
pip install -r requirements.txt
python scripts/build.py
python -m http.server -d _site 8000
```

Open [the English preview](http://localhost:8000/?lang=en). The site fetches `data/site.json` over HTTP. For offline use, open `_site/standalone.html`, which embeds the data, styles and scripts. Run `python scripts/build.py --embed-images` to include local images in the same file.

</details>

<details>
<summary><strong>Weekly dataset discovery</strong></summary>

[Discover SLAM datasets](https://github.com/Junhui-Lei/slam-dataset-atlas/actions/workflows/discover.yml) runs on Mondays at 00:17 UTC (08:17 in Beijing, 09:17 in Tokyo). It searches arXiv submissions and new GitHub repositories from the previous 14 days. The overlap helps catch late indexing.

1. Add a repository secret named `DEEPSEEK_API_KEY` in [Actions secrets](https://github.com/Junhui-Lei/slam-dataset-atlas/settings/secrets/actions). Enter the API key as its value.
2. Under **Workflow permissions** in [Actions settings](https://github.com/Junhui-Lei/slam-dataset-atlas/settings/actions), enable **Allow GitHub Actions to create and approve pull requests**. The workflow opens a pull request (PR) for a maintainer to review and merge.
3. To run immediately, select **Actions → Discover SLAM datasets → Run workflow** on `main`. The search-only option lists leads in the run summary without calling DeepSeek or opening a PR. The same behavior applies when the key is missing.

The [discovery script](scripts/discover.py) searches two sources in order.

- **arXiv** returns up to 100 papers, newest submissions first. The title must contain `dataset`, `data set` or `benchmark`. The abstract must contain `SLAM`, `odometry`, `visual localization` or `lidar localization`. Papers with no external links in the abstract or comments appear only in the run summary.
- **GitHub** searches new repository names, descriptions and topics for `SLAM dataset` and `odometry dataset`. Each query returns up to 50 results by star count, excluding forks and archived repositories.

The script checks for duplicates by project URL, paper and name, including dataset filenames in open PRs. Each run makes up to 20 billable DeepSeek requests. The model uses the abstract and comments or the repository description and the first 7,000 characters of its README to propose bilingual entries. Links must come from the search results. Reviewers check that the data is available for download.

When candidates pass validation, the workflow submits the dataset files, translations, both README tables and the site index together. A run with no new entries creates no PR. Check access, year, license, sensors, reference coverage and translations before merging. The initial year comes from the first arXiv submission or the repository creation date. New entries default to **Room to improve**.

If PR creation fails after the branch is pushed, find the branch in the run summary. After fixing permissions, select that `datasets/weekly-…` branch under **Run workflow** and leave the search-only option unchecked. The workflow validates the saved entries and opens the PR without calling DeepSeek again. Pushing changes to a candidate branch also runs this check. An existing PR stays open for the same branch.

To preview locally, run `python scripts/discover.py --dry-run`. To write candidates, set the environment variable `DEEPSEEK_API_KEY`, run `python scripts/discover.py --days 14 --limit 20` and rebuild. The [workflow file](.github/workflows/discover.yml) sets the schedule and request limit.

</details>

<details>
<summary><strong>Select datasets in a pull request · /keep</strong></summary>

The weekly PR includes all candidates by default. To keep only entries 2 and 3, post `/keep 2 3` on its own line in a new comment under **Conversation**. Use the numbers in the PR description. This command requires write access to the repository.

The bot updates the candidate files, translations, both README tables and the site index on the same branch. It updates the PR description and replies without running another search or calling DeepSeek. Numbers stay fixed. List the entire selection each time. For example, a new comment with `/keep 1 3` restores entry 1 from the first commit and removes entry 2. Editing a comment has no effect. An invalid number leaves the whole selection unchanged. Close the PR to skip all candidates.

Wait for the reply and check **Files changed**. Make any manual edits after selecting candidates, then run `python scripts/build.py`. The website updates when a maintainer merges the PR into `main`.

</details>

<details>
<summary><strong>Repository layout and deployment</strong></summary>

| Path | Contents |
|---|---|
| [index.html](index.html) | Website markup and bilingual page text |
| [assets/](assets/) | Styles, interactive features and README banner |
| [data/datasets/](data/datasets/) | One YAML file per dataset and a template |
| [data/directions.yml](data/directions.yml) | Research topics |
| [data/frameworks.yml](data/frameworks.yml) | Recordings bundled with open-source LIO frameworks |
| [data/site.yml](data/site.yml) | Update month, sensor tags, platforms, saturation labels and featured datasets |
| [data/en.yml](data/en.yml) | English translations of catalog content |
| [data/site.json](data/site.json) | Website index built from the YAML files |
| [docs/](docs/) | Research questions and experiments in English and Chinese |
| [images/](images/) | Figures from papers and official project pages |
| [scripts/](scripts/) | Validation, builds, dataset discovery and figure downloads |
| [.github/workflows/](.github/workflows/) | Weekly discovery and GitHub Pages deployment |

GitHub Pages can serve the repository root on `main` using the committed index. To publish the full `_site/` directory, including the standalone file, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.

</details>

## Sources and license

- **Data sources** · Entries summarize papers and project pages. Providers host the dataset files. We have not verified every archive. Check official documentation for releases, calibration, timing, reference coverage and terms of use.
- **Statistics** · OpenAlex citation counts often run below Google Scholar counts. GitHub stars reflect the collection date and sometimes refer to a toolkit repository.
- **Acknowledgments** · [youngguncho/awesome-slam-datasets](https://github.com/youngguncho/awesome-slam-datasets) inspired the classification and catalog layout.

[MIT license](LICENSE) · [Back to research questions ↑](#research-questions)
