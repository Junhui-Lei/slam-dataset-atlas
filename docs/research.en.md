# Choosing a dataset by research question

**[Open the atlas website ↗](https://junhui-lei.github.io/slam-dataset-atlas/?lang=en#catalog)** · [Research index](../README.en.md#research-questions) · [简体中文](research.zh.md)

A ★ marks datasets used in at least two papers evaluating different methods between 2024 and 2026. The links below lead to project pages and papers.

## LiDAR degeneracy

**Where does LiDAR registration lose geometric constraints?**

A scan can slide along a long corridor with little change in registration error. A single plane leaves motion parallel to the surface poorly constrained. How can you identify these directions and decide when to bring in a camera or an inertial measurement unit (IMU)?

- **Start with** [GEODE](https://thisparticle.github.io/geode/) ★. It labels stairs, tunnels, waterways and off-road sections and lets you compare LiDAR scan patterns in the same setting.
- **Try this** · Measure the strength of each constraint. Does adding information only along the weak directions prevent drift?
- **Datasets** · [GEODE](https://thisparticle.github.io/geode/) ★, [Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★, [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [SubT-MRS](https://superodometry.com/datasets), [FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2), [R3LIVE](https://github.com/ziv-lin/r3live_dataset), [M3DGR](https://github.com/sjtuyinjie/M3DGR), [M2DGR](https://sjtu-visys.github.io/M2DGR/) ★, [BotanicGarden](https://github.com/robot-pesg/BotanicGarden), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025)

## Long-term localization

**How long can a robot reuse a map?**

Seasons, weather and construction change both the appearance and the geometry of a place. Repeated traversals let you measure how relocalization accuracy changes as a map ages and when to merge observations from different sessions.

- **Start with** [NCLT](https://robots.engin.umich.edu/nclt/index.html). Its 27 well-documented sessions cover more than a year on the same campus.
- **Try this** · Increase the time between the mapping and query runs. Which features remain useful across seasons?
- **Datasets** · [NCLT](https://robots.engin.umich.edu/nclt/index.html), [Oxford RobotCar](https://robotcar-dataset.robots.ox.ac.uk/), [Boreas](https://www.boreas.utias.utoronto.ca/) ★, [UTBM Robocar](https://epan-utbm.github.io/utbm_robocar_dataset/), [MulRan](https://sites.google.com/view/mulran-pr) ★, [HeLiPR](https://sites.google.com/view/heliprdataset), [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [MCD](https://mcdviral.github.io/), [Kimera-Multi](https://github.com/MIT-SPARK/Kimera-Multi-Data)

## Poor visibility

**Can radar and thermal imaging keep odometry running in poor visibility?**

Rain, snow, smoke and dust can degrade cameras and LiDAR. Millimeter-wave radar works through many of these conditions but has noisy, low-resolution returns. Thermal cameras can capture a scene in darkness.

- **Start with** [Boreas](https://www.boreas.utias.utoronto.ca/) ★. It covers four seasons and provides reference trajectories, a development kit and an odometry leaderboard.
- **Try this** · Model radar measurement noise and test whether Doppler velocity directly constrains ego-motion.
- **Datasets** · [Boreas](https://www.boreas.utias.utoronto.ca/) ★, [Oxford Radar RobotCar](https://oxford-robotics-institute.github.io/radar-robotcar-dataset/) ★, [MulRan](https://sites.google.com/view/mulran-pr) ★, [ColoRadar](https://arpg.colorado.edu/coloradar/), [ColoRadar+](https://arpg.colorado.edu/coloradarplus/), [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/), [OdomBeyondVision](https://github.com/MAPS-Lab/OdomBeyondVision), [M2DGR](https://sjtu-visys.github.io/M2DGR/) ★, [SubT-MRS](https://superodometry.com/datasets), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [NTU4DRadLM](https://github.com/junzhang2016/NTU4DRadLM), [SNAIL Radar](https://snail-radar.github.io), [GaRLILEO](https://garlileo.github.io/GaRLILEO/)

## Event cameras

**When do event cameras help with fast motion and extreme lighting?**

Fast motion blurs conventional frames. Sudden changes in brightness can saturate an image or leave it underexposed. Event cameras record individual brightness changes with low latency and high dynamic range.

- **Start with** [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html). Small files, simple formats and motion capture on handheld runs make it a practical introduction.
- **Try this** · Couple events tightly with IMU measurements. At what speed or lighting contrast do events outperform frames?
- **Datasets** · [RPG Event-Camera](https://rpg.ifi.uzh.ch/davis_data.html), [TUM-VIE](https://cvg.cit.tum.de/data/datasets/visual-inertial-event-dataset), [UZH-FPV](https://fpv.ifi.uzh.ch/), [MVSEC](https://daniilidis-group.github.io/mvsec/), [DSEC](https://dsec.ifi.uzh.ch/), [VECtor](https://star-datasets.github.io/vector/), [CEAR](https://daroslab.github.io/cear/)

## Urban GNSS

**How should odometry use GNSS in urban canyons and tunnels?**

Tall buildings block and reflect satellite signals, causing sudden position jumps. Reception can disappear in tunnels. Raw global navigation satellite system (GNSS) observations allow tight coupling with local odometry and correction of accumulated drift when signals return.

- **Start with** [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset). It provides raw RINEX observations and a separate GNSS/INS reference.
- **Try this** · Detect and reject multipath observations. How much does tight coupling improve on fusion with position fixes alone?
- **Datasets** · [UrbanNav](https://github.com/IPNL-POLYU/UrbanNavDataset), [UrbanLoco](https://github.com/weisongwen/UrbanLoco), [Complex Urban](https://sites.google.com/view/complex-urban-dataset), [MARS-LVIG](https://mars.hku.hk/dataset.html) ★, [M3DGR](https://github.com/sjtuyinjie/M3DGR), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025), [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset), [GVINS Dataset](https://github.com/HKUST-Aerial-Robotics/GVINS-Dataset), [GICI Dataset](https://github.com/chichengcn/gici-open-dataset)

## Cross-platform transfer

**Can the same estimator work across platforms and LiDAR designs?**

Handheld rigs, quadrupeds, cars and drones move differently. Spinning, non-repetitive and frequency-modulated continuous-wave (FMCW) LiDARs also sample the scene differently.

- **Start with** [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/). The same sensor suite on four platforms lets you isolate the effect of motion.
- **Try this** · Keep the parameters fixed across platforms, then change the LiDAR. Which parameters need retuning, and how sensitive is the method to the scan pattern?
- **Datasets** · [FusionPortableV2](https://fusionportable.github.io/dataset/fusionportable_v2/), [FusionPortable 2022](https://fusionportable.github.io/dataset/fusionportable/), [GEODE](https://thisparticle.github.io/geode/) ★, [HeLiPR](https://sites.google.com/view/heliprdataset), [SubT-MRS](https://superodometry.com/datasets), [MCD](https://mcdviral.github.io/), [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [MVSEC](https://daniilidis-group.github.io/mvsec/), [GrandTour](https://grand-tour.leggedrobotics.com/)

## Auxiliary sensors

**What can pressure, UWB, wheel speed and magnetometers add?**

Air or water pressure constrains vertical motion. Ultra-wideband (UWB) ranges measure distance to anchors. Wheel encoders constrain planar speed. Each can help when a primary sensor loses information.

- **Start with** [ADVIO](https://github.com/AaltoVision/ADVIO) for phone barometer data across floors and elevators. Compare [FoMo](https://fomo.norlab.ulaval.ca) for forest trails and [AQUALOC](https://www.lirmm.fr/aqualoc/) for underwater pressure.
- **Try this** · Measure the improvement during sensor degradation. Can you estimate a slowly changing barometer bias online?
- **Datasets** · [ADVIO](https://github.com/AaltoVision/ADVIO), [FoMo](https://fomo.norlab.ulaval.ca), [AQUALOC](https://www.lirmm.fr/aqualoc/), [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★, [MCD](https://mcdviral.github.io/), [Complex Urban](https://sites.google.com/view/complex-urban-dataset), [NCLT](https://robots.engin.umich.edu/nclt/index.html), [Boreas](https://www.boreas.utias.utoronto.ca/) ★, [M3DGR](https://github.com/sjtuyinjie/M3DGR), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [UTIL](https://utiasdsl.github.io/util-uwb-dataset/), [GrandTour](https://grand-tour.leggedrobotics.com/), [Leg-KILO](https://github.com/ouguangjun/legkilo-dataset), [LIKO](https://github.com/Mr-Zqr/LIKO), [KILVO](https://github.com/JixinGao/KILVO), [HR²-KILO](https://github.com/JixinGao/HR2-KILO), [SSIO Humanoid G1](https://huggingface.co/datasets/Open-IO/humanoid-g1-odometry)

## Handheld VIO

**How robust is visual–inertial odometry on consumer hardware?**

Phone cameras often have rolling shutters, low-cost IMUs are noisy and pedestrian motion differs from robot motion. All three affect visual–inertial odometry (VIO) in handheld and augmented reality applications.

- **Start with** [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset). Hardware synchronization and photometric calibration give you a controlled baseline for handheld motion.
- **Try this** · Estimate rolling-shutter readout time and camera–IMU clock offsets online.
- **Datasets** · [ADVIO](https://github.com/AaltoVision/ADVIO), [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset), [PennCOSYVIO](https://daniilidis-group.github.io/penncosyvio/), [Hilti–Trimble–Oxford 2026](https://hilti-challenge.com/dataset-2026), [ScanNet](http://www.scan-net.org) ★

## Learned odometry

**Does learned visual odometry generalize to unseen data?**

Many visual odometry (VO) systems train on synthetic data and encounter new cameras, scenes and motion patterns at deployment. A zero-shot test measures transfer before fine-tuning.

- **Start with** [TartanAir](https://theairlab.org/tartanair-dataset/). It offers varied environments, weather, lighting and camera motion for training.
- **Try this** · Vary one factor at a time to isolate the gap between simulation and real recordings. How much real data closes it?
- **Datasets** · [TartanAir](https://theairlab.org/tartanair-dataset/), [KITTI Odometry](https://www.cvlibs.net/datasets/kitti/eval_odometry.php) ★, [KITTI-360](https://www.cvlibs.net/datasets/kitti-360/), [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★, [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★, [TUM monoVO](https://cvg.cit.tum.de/data/datasets/mono-dataset)

## Neural mapping

**How do neural maps affect tracking and reconstruction?**

Neural radiance fields (NeRFs) and 3D Gaussian splatting (3DGS) support both pose estimation and dense reconstruction. Synthetic sequences provide exact camera poses, while real recordings expose sensor noise and reference errors.

- **Start with** [Replica](https://github.com/facebookresearch/Replica-Dataset) ★. Published neural SLAM results on its indoor sequences make comparisons straightforward.
- **Try this** · Measure how the map representation affects tracking, rendering quality and memory use as scene size grows.
- **Datasets** · [Replica](https://github.com/facebookresearch/Replica-Dataset) ★, [ScanNet](http://www.scan-net.org) ★, [TUM RGB-D](https://cvg.cit.tum.de/data/datasets/rgbd-dataset) ★, [ICL-NUIM](https://www.doc.ic.ac.uk/~ahanda/VaFRIC/iclnuim.html)

## Aerial odometry

**What changes when a drone looks straight down?**

Drones rotate freely and vibrate. At high altitude, distant features often lie close to a single plane, weakening both visual and LiDAR constraints.

- **Start with** [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★. Many open-source VIO systems ship configurations for these flights.
- **Try this** · Measure how well scale and rotation remain observable as altitude increases.
- **Datasets** · [EuRoC MAV](https://projects.asl.ethz.ch/datasets/euroc-mav/) ★, [UZH-FPV](https://fpv.ifi.uzh.ch/), [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★, [MARS-LVIG](https://mars.hku.hk/dataset.html) ★, [MVSEC](https://daniilidis-group.github.io/mvsec/)

## Trajectory evaluation

**How much can you trust an evaluation?**

Before comparing absolute trajectory errors, check how the reference was built, which intervals it covers and whether it shares inputs with your estimator. Reference uncertainty can exceed the difference between two methods.

- **Start with** [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★. Its tutorial explains how to compare a body trajectory with position-only measurements of a prism mounted away from the IMU.
- **Try this** · Vary the alignment and evaluation interval. Does the ranking change? How large is the reference error?
- **Datasets** · [NTU VIRAL](https://ntu-aris.github.io/ntu_viral_dataset/) ★, [Hilti 2021](https://hilti-challenge.com/dataset-2021), [Hilti–Oxford 2022](https://hilti-challenge.com/dataset-2022) ★, [Hilti 2023](https://www.hilti-challenge.com/dataset-2023.html), [NCLT](https://robots.engin.umich.edu/nclt/index.html), [Newer College](https://ori-drs.github.io/newer-college-dataset/) ★, [MCD](https://mcdviral.github.io/), [TUM VI](https://cvg.cit.tum.de/data/datasets/visual-inertial-dataset), [FAST-LIVO2](https://github.com/hku-mars/FAST-LIVO2), [DSEC](https://dsec.ifi.uzh.ch/), [View of Delft](https://tudelft-iv.github.io/view-of-delft-dataset/), [i2Nav-Robot](https://github.com/i2Nav-WHU/i2Nav-Robot), [Backpack2025](https://github.com/CNITECH-CV-LAB/Backpack2025), [IC-GVINS Robot](https://github.com/i2Nav-WHU/IC-GVINS#33-ic-gvins-robot-dataset)

[↑ Back to the research index](../README.en.md#research-questions)
