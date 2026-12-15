# SLAM Dataset Atlas

[简体中文](README.md) · **English**

Find public datasets for simultaneous localization and mapping (SLAM) and odometry. Start with a research question, compare sensor setups and check which errors the reference trajectory can measure.

[Open the English atlas](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en) · [Research questions](#research-questions) · [Dataset catalog](#dataset-catalog) · [Evaluation guide](#evaluation-guide) · [Contribute](#add-or-update-a-dataset)

The website filters datasets by topic, sensor, platform and benchmark saturation. Sort by year, citations or GitHub stars. Each profile covers sensor specifications, reference poses, practical notes and available figures. Search works in English and Chinese. The language switch in the upper right remembers your choice. You can share a profile in English using a link like [GEODE](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#ds=GEODE).

## Research questions

A ★ marks a dataset used in at least two papers evaluating different methods between 2024 and 2026.

### 01. Where does LiDAR registration lose geometric constraints?

A scan can slide along a long corridor with little change in registration error. A single plane leaves motion parallel to the surface poorly constrained. How can you identify these directions and decide when to bring in a camera or an inertial measurement unit (IMU)?

- **Try this** · Measure the strength of each constraint. Does adding information only along the weak directions prevent drift?
- **Start with** [GEODE](https://thisparticle.github.io/geode/) ★. It labels stairs, tunnels, waterways and off-road sections and lets you compare LiDAR scan patterns in the same setting.
- **Related datasets** · [GEODE](https://thisparticle.github.io/geode/) ★, [Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★, [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [SubT-MRS](https://superodometry.com/datasets), [FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2), [R3LIVE](https://github.com/ziv-lin/r3live_dataset), [M3DGR](https://github.com/sjtuyinjie/M3DGR), [M2DGR](https://sjtu-visys.github.io/M2DGR/) ★, [BotanicGarden](https://github.com/robot-pesg/BotanicGarden), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)

### 02. How long can a robot reuse a map?

Seasons, weather and construction change both the appearance and the geometry of a place. Repeated traversals let you measure how relocalization accuracy changes as a map ages and when to merge observations from different sessions.

- **Try this** · Increase the time between the mapping and query runs. Which features remain useful across seasons?
- **Start with** [NCLT](https://robots.engin.umich.edu/nclt/index.html). Its 27 well-documented sessions cover more than a year on the same campus.
- **Related datasets** · [NCLT](https://robots.engin.umich.edu/nclt/index.html), [Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/), [Boreas](https://www.boreas.utias.utoronto.ca/) ★, [UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/), [MulRan](https://sites.google.com/view/mulran-pr) ★, [HeLiPR](https://sites.google.com/view/heliprdataset), [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [MCD](https://mcdviral.github.io/), [Kimera-Multi](https://github.com/MIT-SPARK/Kimera-Multi-Data)

### 03. Can radar and thermal imaging keep odometry running in poor visibility?

Rain, snow, smoke and dust can degrade cameras and LiDAR. Millimeter-wave radar works through many of these conditions but has noisy, low-resolution returns. Thermal cameras can capture a scene in darkness.

- **Try this** · Model radar measurement noise and test whether Doppler velocity directly constrains ego-motion.
- **Start with** [Boreas](https://www.boreas.utias.utoronto.ca/) ★. It covers four seasons and provides reference trajectories, a development kit and an odometry leaderboard.
- **Related datasets** · [Boreas](https://www.boreas.utias.utoronto.ca/) ★, [Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) ★, [MulRan](https://sites.google.com/view/mulran-pr) ★, [ColoRadar](https://arpg.colorado.edu/coloradar/), [ColoRadar+](https://arpg.colorado.edu/coloradarplus/), [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/), [OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision), [M2DGR](https://sjtu-visys.github.io/M2DGR/) ★, [SubT-MRS](https://superodometry.com/datasets), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM), [SNAIL Radar](https://snail-radar.github.io), [GaRLILEO](https://garlileo.github.io/GaRLILEO/)

### 04. When do event cameras help with fast motion and extreme lighting?

Fast motion blurs conventional frames. Sudden changes in brightness can saturate an image or leave it underexposed. Event cameras record individual brightness changes with low latency and high dynamic range.

- **Try this** · Couple events tightly with IMU measurements. At what speed or lighting contrast do events outperform frames?
- **Start with** [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html). Small files, simple formats and motion capture on handheld runs make it a practical introduction.
- **Related datasets** · [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html), [TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset), [UZH-FPV](https://fpv.ifi.uzh.ch/), [MVSEC](https://daniilidis-group.github.io/mvsec/), [DSEC](https://dsec.ifi.uzh.ch/), [VECtor](https://star-datasets.github.io/vector/), [CEAR](https://daroslab.github.io/cear/)

### 05. How should odometry use GNSS in urban canyons and tunnels?

Tall buildings block and reflect satellite signals, causing sudden position jumps. Reception can disappear in tunnels. Raw global navigation satellite system (GNSS) observations allow tight coupling with local odometry and correction of accumulated drift when signals return.

- **Try this** · Detect and reject multipath observations. How much does tight coupling improve on fusion with position fixes alone?
- **Start with** [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset). It provides raw RINEX observations and a separate GNSS/INS reference.
- **Related datasets** · [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset), [UrbanLoco](https://github.com/weisongwen/UrbanLoco), [Complex Urban](https://sites.google.com/view/complex-urban-dataset), [MARS-LVIG](https://mars.hku.hk/dataset.html) ★, [M3DGR](https://github.com/sjtuyinjie/M3DGR), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025), [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset), [GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset), [GICI Dataset](https://github.com/chichengcn/gici-open-dataset)

### 06. Can the same estimator work across platforms and LiDAR designs?

Handheld rigs, quadrupeds, cars and drones move differently. Spinning, non-repetitive and frequency-modulated continuous-wave (FMCW) LiDARs also sample the scene differently.

- **Try this** · Keep the parameters fixed across platforms, then change the LiDAR. Which parameters need retuning, and how sensitive is the method to the scan pattern?
- **Start with** [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/). The same sensor suite on four platforms lets you isolate the effect of motion.
- **Related datasets** · [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/), [FusionPortable 2022](https://fusionportable.github.io/dataset/fusionportable/), [GEODE](https://thisparticle.github.io/geode/) ★, [HeLiPR](https://sites.google.com/view/heliprdataset), [SubT-MRS](https://superodometry.com/datasets), [MCD](https://mcdviral.github.io/), [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [MVSEC](https://daniilidis-group.github.io/mvsec/), [GrandTour](https://grand-tour.leggedrobotics.com/)

### 07. What can pressure, UWB, wheel speed and magnetometers add?

Air or water pressure constrains vertical motion. Ultra-wideband (UWB) ranges measure distance to anchors. Wheel encoders constrain planar speed. Each can help when a primary sensor loses information.

- **Try this** · Measure the improvement during sensor degradation. Can you estimate a slowly changing barometer bias online?
- **Start with** [ADVIO](https://github.com/AaltoVision/ADVIO) for phone barometer data across floors and elevators. Compare [FoMo](https://fomo.norlab.ulaval.ca) for forest trails and [AQUALOC](https://www.lirmm.fr/aqualoc/) for underwater pressure.
- **Related datasets** · [ADVIO](https://github.com/AaltoVision/ADVIO), [FoMo](https://fomo.norlab.ulaval.ca), [AQUALOC](https://www.lirmm.fr/aqualoc/), [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★, [MCD](https://mcdviral.github.io/), [Complex Urban](https://sites.google.com/view/complex-urban-dataset), [NCLT](https://robots.engin.umich.edu/nclt/index.html), [Boreas](https://www.boreas.utias.utoronto.ca/) ★, [M3DGR](https://github.com/sjtuyinjie/M3DGR), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [UTIL](https://utiasdsl.github.io/util-uwb-dataset/), [GrandTour](https://grand-tour.leggedrobotics.com/), [Leg-KILO](https://github.com/ouguangjun/legkilo-dataset), [LIKO](https://github.com/Mr-Zqr/LIKO), [KILVO](https://github.com/JixinGao/KILVO), [HR²-KILO](https://github.com/JixinGao/HR2-KILO), [SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry)

### 08. How robust is visual–inertial odometry on consumer hardware?

Phone cameras often have rolling shutters, low-cost IMUs are noisy and pedestrian motion differs from robot motion. All three affect visual–inertial odometry (VIO) in handheld and augmented reality applications.

- **Try this** · Estimate rolling-shutter readout time and camera–IMU clock offsets online.
- **Start with** [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset). Hardware synchronization and photometric calibration give you a controlled baseline for handheld motion.
- **Related datasets** · [ADVIO](https://github.com/AaltoVision/ADVIO), [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset), [PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/), [Hilti–Trimble–Oxford 2026](https://hilti-challenge.com/dataset-2026), [ScanNet](http://www.scan-net.org) ★

### 09. Does learned visual odometry generalize to unseen data?

Many visual odometry (VO) systems train on synthetic data and encounter new cameras, scenes and motion patterns at deployment. A zero-shot test measures transfer before fine-tuning.

- **Try this** · Vary one factor at a time to isolate the gap between simulation and real recordings. How much real data closes it?
- **Start with** [TartanAir](https://theairlab.org/tartanair-dataset/). It offers varied environments, weather, lighting and camera motion for training.
- **Related datasets** · [TartanAir](https://theairlab.org/tartanair-dataset/), [KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php) ★, [KITTI-360](https://www.cvlibs.net/datasets/kitti-360/), [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★, [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★, [TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset)

### 10. How do neural maps affect tracking and reconstruction?

Neural radiance fields (NeRFs) and 3D Gaussian splatting (3DGS) support both pose estimation and dense reconstruction. Synthetic sequences provide exact camera poses, while real recordings expose sensor noise and reference errors.

- **Try this** · Measure how the map representation affects tracking, rendering quality and memory use as scene size grows.
- **Start with** [Replica](https://github.com/facebookresearch/Replica-Dataset) ★. Published neural SLAM results on its indoor sequences make comparisons straightforward.
- **Related datasets** · [Replica](https://github.com/facebookresearch/Replica-Dataset) ★, [ScanNet](http://www.scan-net.org) ★, [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★, [ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html)

### 11. What changes when a drone looks straight down?

Drones rotate freely and vibrate. At high altitude, distant features often lie close to a single plane, weakening both visual and LiDAR constraints.

- **Try this** · Measure how well scale and rotation remain observable as altitude increases.
- **Start with** [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★. Many open-source VIO systems ship configurations for these flights.
- **Related datasets** · [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★, [UZH-FPV](https://fpv.ifi.uzh.ch/), [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★, [MARS-LVIG](https://mars.hku.hk/dataset.html) ★, [MVSEC](https://daniilidis-group.github.io/mvsec/)

### 12. How much can you trust an evaluation?

Before comparing absolute trajectory errors, check how the reference was built, which intervals it covers and whether it shares inputs with your estimator. Reference uncertainty can exceed the difference between two methods.

- **Try this** · Vary the alignment and evaluation interval. Does the ranking change? How large is the reference error?
- **Start with** [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★. Its tutorial explains how to compare a body trajectory with position-only measurements of a prism mounted away from the IMU.
- **Related datasets** · [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★, [Hilti 2021](https://hilti-challenge.com/dataset-2021), [Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★, [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [NCLT](https://robots.engin.umich.edu/nclt/index.html), [Newer College](https://ori-drs.github.io/newer-college-dataset/) ★, [MCD](https://mcdviral.github.io/), [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset), [FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2), [DSEC](https://dsec.ifi.uzh.ch/), [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025), [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)

## Dataset catalog

The catalog lists datasets by year. **Saturated** benchmarks are useful for comparisons with prior work. **Widely used** benchmarks still have open problems. **Room to improve** highlights newer releases or particularly challenging conditions. These labels reflect an editorial judgment about research opportunities.

Edit the [dataset files](data/datasets/) and [English translations](data/en.yml) to update this table. The build refreshes both language editions.

<!-- datasets:start -->
| Dataset | Year | Venue | Platform | Sensors | Trajectory reference | Saturation |
|---|---|---|---|---|---|---|
| [KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php) | 2012 | CVPR | Car | Grayscale and color stereo + LiDAR | Public poses for 00–10, withheld for 11–21 | Saturated |
| [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) | 2012 | IROS | Handheld / wearable | Kinect RGB-D + accelerometer only | External 100 Hz motion capture, coverage varies | Saturated |
| [ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html) | 2014 | ICRA | Simulation | Synthetic RGB and depth | Per-frame simulated 6DoF poses, plus living room surface | Saturated |
| [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) | 2016 | IJRR | UAV | Grayscale stereo + IMU | Aligned trajectories from Vicon 6DoF or Leica 3D positions | Saturated |
| [NCLT](https://robots.engin.umich.edu/nclt/) | 2016 | IJRR | Ground robot | 32-beam LiDAR, panoramic camera, IMU, RTK-GNSS, wheel speed | LiDAR SLAM fused with RTK | Widely used |
| [TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset) | 2016 | arXiv | Handheld / wearable | Photometrically calibrated grayscale monocular camera | Endpoint drift only, with loop closure off | Widely used |
| [Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/) | 2017 | IJRR | Car | Multiple cameras, 2D / 3D LiDAR, GPS/INS | GPS/INS, RTK added in 2020 | Widely used |
| [PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/) | 2017 | ICRA | Handheld / wearable | Color and grayscale cameras + 3 IMUs | AprilTag poses, about 10 cm position accuracy | Widely used |
| [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html) | 2017 | IJRR | Multiple platforms | Monocular events, grayscale frames, IMU and simulation | 6DoF motion capture for handheld runs, separate stage and simulation references | Widely used |
| [ScanNet](http://www.scan-net.org) | 2017 | CVPR | Handheld / wearable | Consumer RGB + depth | BundleFusion estimates, no independent reference | Widely used |
| [ADVIO](https://github.com/AaltoVision/ADVIO) | 2018 | ECCV | Handheld / wearable | RGB, IMU, magnetometer and barometer | 100 Hz poses from IMU and manual position fixes | Widely used |
| [MVSEC](https://daniilidis-group.github.io/mvsec/) | 2018 | RA-L | Multiple platforms | Stereo DAVIS event cameras, LiDAR, IMU, GPS | Motion capture / LiDAR odometry | Widely used |
| [TUM-VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset) | 2018 | IROS | Handheld / wearable | Stereo fisheye cameras, IMU | Motion capture at endpoints only on long runs | Widely used |
| [AQUALOC](https://www.lirmm.fr/aqualoc/) | 2019 | IJRR | Underwater / surface | Grayscale camera, IMU, magnetometer, pressure, depth and sensor temperature | Offline COLMAP poses scaled by depth, sampled frames only | Room to improve |
| [Bonn RGB-D Dynamic](https://www.ipb.uni-bonn.de/data/rgbd-dynamic-dataset/) | 2019 | IROS | Handheld / wearable | RGB-D | Motion capture | Widely used |
| [KAIST Complex Urban](https://sites.google.com/view/complex-urban-dataset) | 2019 | IJRR | Car | Two 16-beam LiDARs, 2D LiDAR, stereo, IMU, fiber-optic gyro, VRS-GPS, wheel speed | VRS-GPS, fiber-optic gyro and SLAM fusion | Widely used |
| [Replica](https://github.com/facebookresearch/Replica-Dataset) | 2019 | arXiv | Simulation | Rendered RGB + depth | Exact rendering poses and reference geometry | Saturated |
| [SemanticKITTI](http://www.semantic-kitti.org/) | 2019 | ICCV | Car | 64-beam LiDAR | Per-point semantic labels | Widely used |
| [UZH-FPV](https://fpv.ifi.uzh.ch/) | 2019 | ICRA | UAV | Event camera, stereo cameras, IMU | Leica total station | Widely used |
| [4Seasons](https://cvg.cit.tum.de/data/datasets/4seasons-dataset) | 2020 | GCPR | Car | Stereo cameras, IMU, RTK-GNSS | Centimeter-level RTK-GNSS and visual–inertial fusion | Room to improve |
| [MulRan](https://sites.google.com/view/mulran-pr) | 2020 | ICRA | Car | 64-beam LiDAR, Navtech radar, GPS | Baseline optimized with GPS and LiDAR registration | Widely used |
| [Newer College](https://ori-drs.github.io/newer-college-dataset/) | 2020 | IROS | Handheld / wearable | 64-beam Ouster LiDAR, infrared stereo, IMU | Centimeter-level ICP alignment to a Leica survey map | Widely used |
| [Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) | 2020 | ICRA | Car | Navtech radar, LiDAR, cameras, GPS/INS | Optimized radar odometry + GPS/INS | Widely used |
| [TartanAir](https://theairlab.org/tartanair-dataset/) | 2020 | IROS | Simulation | Simulated stereo, depth, flow and segmentation | Simulator ground truth | Widely used |
| [UrbanLoco](https://github.com/weisongwen/UrbanLoco) | 2020 | ICRA | Car | LiDAR, cameras, IMU, GNSS observations and fixes | SPAN-CPT RTK-GNSS/INS, check accuracy during outages | Widely used |
| [UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/) | 2020 | IROS | Car | Multiple LiDARs, cameras, radar, IMU and GNSS by run | GPS-RTK positions on selected intervals | Widely used |
| [DSEC](https://dsec.ifi.uzh.ch/) | 2021 | RA-L | Car | Stereo events, stereo RGB, LiDAR, RTK-GNSS | Disparity and optical flow | Widely used |
| [Hilti SLAM Challenge](https://hilti-challenge.com/) | 2021 | Challenge, RA-L 2023 | Handheld / wearable | LiDAR, multiple cameras, IMU | Millimeter-level survey targets / total station | Room to improve |
| [TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset) | 2021 | IROS | Handheld / wearable | Stereo events, grayscale stereo, IMU | 120 Hz motion capture, usually at endpoints | Widely used |
| [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset) | 2021 | ION GNSS+ | Car | Raw multi-receiver GNSS, LiDAR, cameras, IMU | NovAtel SPAN-CPT RTK/INS | Room to improve |
| [ColoRadar](https://arpg.colorado.edu/coloradar/) | 2022 | IJRR | Handheld / wearable | Dual FMCW radar, 64-beam LiDAR, IMU | Optimized LiDAR/IMU with loops, Vicon on ASPEN only | Room to improve |
| [GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset) | 2022 | T-RO (GVINS) | Multiple platforms | VI-Sensor stereo (MT9V034), ADIS16448 IMU, raw u-blox ZED-F9P GNSS | RTK from the same ZED-F9P, nominally 1 cm in open sky | Widely used |
| [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset) | 2022 | RA-L | Ground robot | Monocular camera, ADIS16465 IMU, GNSS-RTK fixes | Navigation-grade GNSS/INS. Check outages and file coverage. | Widely used |
| [KITTI-360](https://www.cvlibs.net/datasets/kitti-360/) | 2022 | TPAMI | Car | Stereo, dual fisheye, 64-beam and push-broom LiDAR, OXTS GPS/IMU | Joint OXTS, LiDAR and image optimization using shared inputs | Widely used |
| [M2DGR](https://github.com/SJTU-ViSYS/M2DGR) | 2022 | RA-L | Ground robot | Six fisheyes, sky camera, infrared, event camera, VI-Sensor, 32-beam LiDAR, IMU, GNSS, RTK | Motion capture, laser tracker and RTK | Widely used |
| [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) | 2022 | IJRR | UAV | Two 16-beam Ouster LiDARs, stereo, IMU, UWB | Leica laser tracker | Widely used |
| [OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision) | 2022 | IROS | Multiple platforms | Millimeter-wave radar, LWIR, RGB-D, LiDAR, IMU | Vicon for UAV, wheel and A-LOAM proxies elsewhere. Repository returned 404. | Room to improve |
| [VECtor](https://star-datasets.github.io/vector/) | 2022 | RA-L | Handheld / wearable | Stereo events, stereo RGB, RGB-D, LiDAR, IMU | Motion capture for small scenes, FARO map alignment for large scenes | Room to improve |
| [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/) | 2022 | RA-L | Car | 4D radar, 64-beam LiDAR, standard monocular stream | RTK-GPS/IMU/wheel fusion. Radar compensation risks reference leakage. | Room to improve |
| [Boreas](https://www.boreas.utias.utoronto.ca/) | 2023 | IJRR | Car | 128-beam LiDAR, Navtech radar, camera, Applanix GNSS/INS | Centimeter-level Applanix post-processing | Room to improve |
| [GICI Dataset](https://github.com/chichengcn/gici-open-dataset) | 2023 | RA-L (GICI-LIB) | Car | Tersus David30 multi-frequency GNSS, BMI088 IMU, MT9V034 camera, Livox Mid-70 | Joint post-processing of fiber-optic IMU and raw GNSS measurements | Room to improve |
| [Kimera-Multi Data](https://github.com/MIT-SPARK/Kimera-Multi-Data) | 2023 | IROS | Ground robot | RealSense D455 (RGB-D, infrared stereo, IMU), Velodyne VLP-16 / Ouster OS1-64, wheel odometry | LiDAR SLAM map with indoor total station or outdoor differential GPS, then LOCUS 2.0 localization | Room to improve |
| [NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM) | 2023 | ITSC | Multiple platforms | Oculii Eagle 4D radar, iRay thermal, Livox Horizon, webcam, VN-100 IMU, u-blox F9P RTK | R2LIVE optimized with loops and car-only RTK | Room to improve |
| [ScanNet++](https://scannetpp.mlsg.cit.tum.de/scannetpp/) | 2023 | ICCV | Handheld / wearable | Laser scanner, interchangeable-lens camera, iPhone RGB-D | Precise laser geometry and semantic labels | Room to improve |
| [WHU-Helmet](https://github.com/kafeiyin00/WHU-HelmetDataset) | 2023 | IEEE TGRS | Handheld / wearable | Livox Mid-70 or Avia, IMU, global-shutter camera and reference fiber-optic IMU | Fiber-optic IMU with progressive trajectory correction and surveyed checks | Room to improve |
| [BotanicGarden](https://github.com/robot-pesg/BotanicGarden) | 2024 | RA-L | Ground robot | LiDAR, stereo, IMU, wheel speed | TLS map localization, 0.6–2.3 cm | Room to improve |
| [CEAR](https://daroslab.github.io/cear/) | 2024 | RA-L | Quadruped | DAVIS346 / DVXplorer Lite events, RealSense D455, VLP-16, VN-100 IMU, 12 encoders | OptiTrack in the capture room, Faster-LIO elsewhere | Room to improve |
| [ENWIDE](https://projects.asl.ethz.ch/datasets/enwide) | 2024 | ICRA 2024 (COIN-LIO) | Handheld / wearable | Ouster OS0-128 Rev D with built-in IMU | Leica MS60 tracks prism atop LiDAR | Room to improve |
| [HeLiPR](https://sites.google.com/view/heliprdataset) | 2024 | IJRR | Car | Ouster 128-beam, Velodyne 16-beam, Livox Avia, Aeva FMCW LiDAR | Global UTM poses per LiDAR | Room to improve |
| [Leg-KILO Dataset](https://github.com/ouguangjun/legkilo-dataset) | 2024 | RA-L (Leg-KILO) | Quadruped | Velodyne VLP-16, Go1 IMU, 12 encoders and foot force sensors | Prior map or offline optimization such as GR-Fusion. Closure error on corridor and slope. | Room to improve |
| [LIKO Dataset](https://github.com/Mr-Zqr/LIKO) | 2024 | ICRA (LIKO) | Humanoid / biped | Velodyne VLP-16, Xsens MTi-100, joint encoders, dual six-axis foot force sensors | VICON motion capture | Room to improve |
| [MARS-LVIG](https://mars.hku.hk/dataset.html) | 2024 | IJRR | UAV | Livox solid-state LiDAR, global-shutter camera, IMU, raw GNSS | Onboard RTK and post-processed DJI L1 map | Room to improve |
| [MCD](https://mcdviral.github.io/) | 2024 | CVPR | Multiple platforms | Spinning Ouster and non-repetitive Livox LiDARs, cameras, IMU, UWB | Continuous-time alignment to a survey map | Room to improve |
| [S3E](https://github.com/PengYu-Team/S3E) | 2024 | arXiv | Multiple platforms | 360° LiDAR, stereo, IMU, inter-robot UWB | Dual-antenna RTK outdoors / motion capture at indoor endpoints | Room to improve |
| [SubT-MRS](https://superodometry.com/datasets) | 2024 | CVPR | Multiple platforms | LiDAR, fisheye, IMU, thermal | FARO prior map registration and sensor fusion | Room to improve |
| [UTIL](https://utiasdsl.github.io/util-uwb-dataset/) | 2024 | IJRR | UAV | Decawave DWM1000 UWB (TDOA2 / TDOA3), IMU, optical flow, ToF altitude | Vicon at 200 Hz, millimeter accuracy | Room to improve |
| [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025) | 2025 | RA-L | Handheld / wearable | Dual PandarXT-32, MTi-630 IMU, RTK-GNSS | RTK-anchored dual LiDAR SLAM and offline BA sharing inputs | Room to improve |
| [ColoRadar+](https://arpg.colorado.edu/coloradarplus/) | 2025 | Project page | Multiple platforms | Millimeter-wave radar, IMU, RGB-D. Full list unconfirmed. | Improved odometry claimed, method and coverage unconfirmed | Room to improve |
| [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2) | 2025 | IJRR | Multiple platforms | LiDAR, stereo, stereo events, IMU, GNSS/INS, wheel speed / leg kinematics | Total station for handheld and quadruped, RTK-INS for vehicles, color maps | Room to improve |
| [GEODE](https://thisparticle.github.io/geode/) | 2025 | IJRR | Multiple platforms | VLP-16, OS1-64, Livox Avia, stereo, IMU | Motion capture / total station / RTK-INS / map localization by site | Room to improve |
| [HeRCULES](https://sites.google.com/view/herculesdataset) | 2025 | ICRA | Car | Continental ARS548 4D radar, Navtech RAS6 scanning radar, Aeva FMCW LiDAR, stereo, IMU, RTK-GPS | RTK-GPS/INS poses per sensor | Room to improve |
| [HR²-KILO Dataset](https://github.com/JixinGao/HR2-KILO) | 2025 | RA-L (HR²-KILO) | Humanoid / biped | Livox Mid-360, built-in IMU, leg kinematics | Unspecified in the official README | Room to improve |
| [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot) | 2025 | arXiv | Ground robot | Stereo, dual LiDAR, IMU, 4D radar, GNSS fixes, wheel speed and steering | Outdoor GNSS/INS, indoor AT128 map matching and INS sharing LiDAR inputs | Room to improve |
| [M3DGR](https://github.com/sjtuyinjie/M3DGR) | 2025 | arXiv | Ground robot | RGB-D, panorama, Livox Avia + MID360, IMU, wheel speed, GNSS / RTK | Outdoor RTK / indoor OptiTrack | Room to improve |
| [SNAIL Radar](https://snail-radar.github.io) | 2025 | IJRR | Multiple platforms | Oculii Eagle and Continental ARS548 4D radars, Hesai XT32, ZED2i, MTi3DK IMU, Bynav X36D GNSS/INS | LIO in a TLS map at endpoints, fused full route | Room to improve |
| [3DGS-SLAM Assets](https://github.com/lemonbaby2/3dgs-slam-assets) | 2026 | GitHub | Ground robot | Robot sensor rosbags (raw LiDAR/visual odometry data) | Trajectory ground truth source not specified | Room to improve |
| [AquaTriV](https://github.com/Water-Scanner/AquaTriV-Kit) | 2026 | GitHub | Underwater / surface | Monocular and stereo cameras, event camera, 3D laser scanner, IMU, DVL acoustic sensor, pressure sensor | Indoor: motion capture system (MCS); outdoor: INS + Colmap (OpenGT) continuous 6-DoF localization ground truth; dense mapping ground truth from millimeter-level 3D laser reconstruction | Room to improve |
| [CAVERS](https://github.com/spaceuma/cavers) | 2026 | RA-L | Multiple platforms | RealSense D435i (RGB-D + IMU), Optris PI640i thermal, Velodyne VLP-16 | 10 OptiTrack cameras at about 120 Hz, millimeter-level with some gaps | Room to improve |
| [FoMo](https://fomo.norlab.ulaval.ca) | 2026 | IJRR | Ground robot | Two LiDARs, Navtech radar, stereo and monocular cameras, two IMUs, three GNSS receivers, barometer, microphones, wheel speed | PPK with three onboard GNSS receivers and base, position only | Room to improve |
| [GaRLILEO Dataset](https://garlileo.github.io/GaRLILEO/) | 2026 | IJRR (GaRLILEO) | Quadruped | TI IWR1843 radar, MicroStrain 3DM-GV7 IMU, Spot joints and feet, Ouster OS1-32 for reference only | LiDAR localization in a Leica RTC360 survey map or Vicon | Room to improve |
| [GrandTour](https://grand-tour.leggedrobotics.com/) | 2026 | IJRR | Quadruped | Livox Mid-360, Hesai XT32, VLP-16, 10 cameras, 6 depth cameras, multiple IMUs, NovAtel CPT7 GNSS/INS and joint states | Holistic Fusion factor graph combining Leica total station, dual-antenna RTK-GNSS/INS and IMU | Room to improve |
| [Hilti-Trimble-Oxford](https://hilti-trimble-challenge.com/dataset-2026) | 2026 | 2026 Challenge, arXiv | Handheld / wearable | Insta360 ONE RS 1-Inch 360 dual fisheye with IMU, LiDAR–inertial SLAM for reference | LiDAR–inertial SLAM transformed to camera frame by joint calibration | Room to improve |
| [Journey Dataset](https://journey.insait.ai) | 2026 | arXiv | Handheld / wearable | Egocentric video, 360° panoramas, GPS | GPS track covering about 430 km along the route; no higher-accuracy reference trajectory is stated | Room to improve |
| [KILVO Dataset](https://github.com/JixinGao/KILVO) | 2026 | TMECH (KILVO) | Humanoid / biped | Head-mounted Livox Mid-360 and IMU, RealSense D455, Hikvision industrial camera, leg kinematics | Manually measured endpoint displacement only | Room to improve |
| [Radio-Atlas RF Benchmark](https://radio-atlas.github.io/benchmark/) | 2026 | arXiv | Multiple platforms | RF measurements (28.5/60.5/83.5 GHz), RGB cameras, LiDAR, receiver poses | Trajectory ground truth not specified; receiver poses and refined 3D models are provided | Room to improve |
| [RTK-SLAM Dataset](https://rtk-slam-dataset.github.io/) | 2026 | ISPRS Congress 2026 | Handheld / wearable | Livox MID360 with IMU, 2 MP global-shutter camera, UM980 RTK | Static GNSS anchors and Leica TS16 control points, better than 1 cm | Room to improve |
| [SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry) | 2026 | arXiv (SSIO) | Humanoid / biped | Pelvis IMU and 29 joints with position, velocity and estimated torque | SuperOdom LiDAR–inertial poses and velocities | Room to improve |
<!-- datasets:end -->

## Evaluation guide

An absolute trajectory error of 0.1 m means different things with a motion capture system, an RTK receiver or registration against a map.

1. **Check for shared inputs.** A reference built by map registration or SLAM optimization may use the same scans, IMU samples or images as your estimator. Document those dependencies. Cross-check against independent motion capture or a total station where possible. Examples include NCLT, Newer College, SubT-MRS, MCD, KITTI-360, indoor i2Nav-Robot runs and Backpack2025.
2. **Identify the intervals with reference poses.** On long TUM VI, TUM-VIE and TUM monoVO runs, only the start and finish may have reference data. Follow the official endpoint alignment protocol and report accumulated drift. Full-run ATE requires coverage along the route.
3. **Distinguish positions from full poses.** A total station or RTK receiver may provide only 3D positions or a few surveyed targets. Report position error, apply the official lever-arm correction and state the number of targets and scoring rule. Check NTU VIRAL, Hilti 2021, Hilti–Oxford 2022, Hilti 2023 and MARS-LVIG.
4. **Match the degrees of freedom.** Oxford Radar RobotCar provides planar SE(2) poses. Height, roll and pitch are fixed at zero. Project estimates onto the plane and report results for x, y and heading.
5. **Check for reference leakage.** View of Delft radar points include ego-motion compensation, so inspect the raw velocity fields. Use `imu_raw.csv` on Boreas and exclude the post-processed `imu.csv`. Check whether GNSS inputs share the RTK reference source on FusionPortableV2, i2Nav-Robot and Backpack2025.
6. **Specify release and sequence names.** Hardware and reference methods differ across M2DGR and M3DGR, Boreas and Boreas-RT, ColoRadar and ColoRadar+, FusionPortable 2022 and V2, and the Hilti editions from 2021, 2022, 2023 and 2026. Also distinguish Newer College 2020 from its 2021 extension and i2Nav-Robot (2025) from IC-GVINS Robot (2022).
7. **Align coordinate frames and timestamps.** Transform both trajectories to the same sensor origin and axes. Interpolate by time to account for different sampling rates and check clock offsets on sequences without hardware synchronization. Examples include NTU VIRAL, Hilti 2023, DSEC, UrbanNav, BotanicGarden, i2Nav-Robot, Backpack2025 and IC-GVINS Robot.
8. **Choose a metric the data supports.** If official trajectory references are missing or undocumented, report robustness, failure rates, loop endpoint error or map consistency. Describe any reference you derive. Check FAST-LIVO2, DSEC, ColoRadar+ and R3LIVE.

### Metrics and alignment

- **Absolute trajectory error (ATE)** usually reports the root mean square of position errors after alignment. It measures global consistency and is sensitive to loop closure.
- **Relative pose error (RPE) and KITTI relative drift** compare motion over fixed time or distance intervals. They reveal local drift in odometry.
- **Alignment** usually uses SE(3) for metric stereo, LiDAR and VIO trajectories. Use Sim(3) for monocular trajectories with unknown scale and discuss scale drift separately.
- **Odometry evaluation** requires disabling loop closure and global optimization to isolate local motion estimation.
- **Tools** include [evo](https://github.com/MichaelGrupp/evo) for trajectory alignment, ATE and RPE. Follow the official protocols and scoring scripts for benchmarks such as Hilti, Boreas and KITTI.

## Weekly dataset discovery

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

### Select datasets in a pull request

The weekly PR includes all candidates by default. To keep only entries 2 and 3, post `/keep 2 3` on its own line in a new comment under **Conversation**. Use the numbers in the PR description. This command requires write access to the repository.

The bot updates the candidate files, translations, both README tables and the site index on the same branch. It updates the PR description and replies without running another search or calling DeepSeek. Numbers stay fixed. List the entire selection each time. For example, a new comment with `/keep 1 3` restores entry 1 from the first commit and removes entry 2. Editing a comment has no effect. An invalid number leaves the whole selection unchanged. Close the PR to skip all candidates.

Wait for the reply and check **Files changed**. Make any manual edits after selecting candidates, then run `python scripts/build.py`. The website updates when a maintainer merges the PR into `main`.

## Add or update a dataset

[Open an issue](https://github.com/Junhui-Lei/slam-dataset-atlas/issues/new) with the dataset name, official link and suggested change, or submit a pull request.

1. For a new entry, copy [the template](data/datasets/_template.yml) to a lowercase, hyphenated filename such as `data/datasets/my-dataset.yml`.
2. Fill in the required fields and remove unused optional sections. Add translations to [data/en.yml](data/en.yml), for example `"室内长廊": "Indoor corridor"`. Identical source strings share translations. Missing translations fall back to the source text. Set `updated` in [data/site.yml](data/site.yml) to the current month in `YYYY-MM` format.
3. For remote figures, run `python scripts/fetch_images.py my-dataset` to save local copies under `images/`.
4. Run `python scripts/build.py` to validate the data and refresh both README tables and `data/site.json`.
5. Commit the YAML files, figures, `README.md`, `README.en.md` and `data/site.json` together.

To feature a dataset, add its name to `tour` in `data/site.yml`. Add research topics in `data/directions.yml` and sensor tags or platforms in `data/site.yml`.

## Local preview

```bash
pip install -r requirements.txt
python scripts/build.py
python -m http.server -d _site 8000
```

Open [the English preview](http://localhost:8000/?lang=en). The site fetches `data/site.json` over HTTP. For offline use, open `_site/standalone.html`, which embeds the data, styles and scripts. Run `python scripts/build.py --embed-images` to include local images in the same file.

## Repository layout

| Path | Contents |
|---|---|
| [index.html](index.html) | Website markup and bilingual page text |
| [assets/](assets/) | Styles and interactive features |
| [data/datasets/](data/datasets/) | One YAML file per dataset and a template |
| [data/directions.yml](data/directions.yml) | Research topics |
| [data/frameworks.yml](data/frameworks.yml) | Recordings bundled with open-source LIO frameworks |
| [data/site.yml](data/site.yml) | Update month, sensor tags, platforms, saturation labels and featured datasets |
| [data/en.yml](data/en.yml) | English translations of catalog content |
| [data/site.json](data/site.json) | Website index built from the YAML files |
| [images/](images/) | Figures from papers and official project pages |
| [scripts/](scripts/) | Validation, builds, dataset discovery and figure downloads |
| [.github/workflows/](.github/workflows/) | Weekly discovery and GitHub Pages deployment |

GitHub Pages can serve the repository root on `main` using the committed index. To publish the full `_site/` directory, including the standalone file, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.

## Sources and limitations

- The atlas links to official sources. Dataset files remain with their providers. Check the individual licenses and terms before downloading.
- Entries summarize papers and project pages. We have not verified every archive. Consult the official documentation for sequence availability, calibration, synchronization and reference coverage.
- Saturation, suitability for evaluation and difficulty of getting started are editorial judgments.
- OpenAlex citation counts often run below Google Scholar counts. GitHub stars reflect the collection date and sometimes refer to a toolkit repository.
- [youngguncho/awesome-slam-datasets](https://github.com/youngguncho/awesome-slam-datasets) inspired the classification and catalog layout.

## License

[MIT](LICENSE)
