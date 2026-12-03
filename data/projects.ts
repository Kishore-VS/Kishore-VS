export type ProjectStatusType = "simulation" | "research" | "hardware" | "concept";

export type ProjectDiagramKind =
  | "uwb-notch"
  | "fractal-wearable"
  | "radar-servo"
  | "rehabsense-flow"
  | "asl-glove"
  | "veyra-wearable"
  | "none";

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  statusLabel: string;
  statusType: ProjectStatusType;
  featured: boolean;
  priorityTier: "flagship" | "primary" | "archive";
  year: string;
  shortDescription: string;
  fullOverview: string;
  architectureNotes: string[];
  validationBoundary: string;
  technologies: string[];
  highlights: string[];
  metrics?: ProjectMetric[];
  diagramKind: ProjectDiagramKind;
  repoUrl?: string;
  publicationUrl?: string;
  gallery?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  imageSlot: {
    src: string;
    alt: string;
    slotLabel: string;
    slotHint: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "compact-uwb-dual-band-notch-antenna",
    index: "PROJECT 01",
    title: "Compact UWB Antenna with Dual Band Notches",
    shortTitle: "Dual-Notched UWB Antenna",
    category: "RF & Antenna Engineering",
    statusLabel: "EM Simulation · CST Studio",
    statusType: "simulation",
    featured: true,
    priorityTier: "flagship",
    year: "2025–2026",
    shortDescription:
      "Planar monopole antenna modeled in CST Microwave Studio for ultra-wideband operation with targeted rejection notches at 2.4 GHz and 5.8 GHz using C-slot and split-ring resonator structures.",
    fullOverview:
      "Ultra-wideband (UWB) wireless links overlap with narrowband WLAN and ISM services operating around 2.4 GHz and 5.8 GHz. This design models a compact planar monopole radiator incorporating etched C-slot and Split-Ring Resonator (SRR) parasitic elements to suppress co-channel interference at those two bands while preserving wideband impedance matching across the remaining spectrum.",
    architectureNotes: [
      "Radiating planar monopole patch paired with a partial ground plane to sustain wideband impedance bandwidth.",
      "Etched C-slot geometry tuned to create localized resonant current paths corresponding to the lower 2.4 GHz rejection notch.",
      "Split-Ring Resonator (SRR) coupling near the feed/radiator region introducing strong magnetic coupling for the upper 5.8 GHz notch.",
      "Parametric sweep analysis in CST Microwave Studio evaluating slot dimensions, gap width, and substrate coupling effects.",
    ],
    validationBoundary:
      "Simulation-stage electromagnetic study conducted in CST Microwave Studio. Physical PCB fabrication and vector network analyzer (VNA) / anechoic chamber measurements have not yet been completed.",
    technologies: [
      "CST Microwave Studio",
      "Planar Monopole",
      "C-Slot Notch",
      "Split-Ring Resonator (SRR)",
      "S-Parameter Analysis",
    ],
    highlights: [
      "Targeted dual rejection bands centered around 2.4 GHz and 5.8 GHz",
      "Full-wave S₁₁ return loss, surface current, gain, and radiation efficiency evaluation in CST",
      "Compact planar geometry suited for integrated wireless front-end modules",
    ],
    metrics: [
      { label: "Lower Notch Target", value: "2.4 GHz", note: "ISM / WLAN band suppression" },
      { label: "Upper Notch Target", value: "5.8 GHz", note: "Upper WLAN band suppression" },
      { label: "Filtering Elements", value: "C-Slot + SRR", note: "Planar etched & coupled" },
      { label: "Verification Stage", value: "CST Simulation", note: "Not yet fabricated" },
    ],
    diagramKind: "uwb-notch",
    imageSlot: {
      src: "/images/projects/uwb-notch-antenna.jpg",
      alt: "CST Microwave Studio layout and S11 simulation plot for Compact UWB Dual-Notched Antenna",
      slotLabel: "CST Geometry / S₁₁ Plot Slot",
      slotHint:
        "Add your CST geometry render or S11/Gain plot at public/images/projects/uwb-notch-antenna.jpg",
    },
  },
  {
    slug: "doppler-weather-radar-servo-model",
    index: "PROJECT 02",
    title: "Doppler Weather Radar Servo Model",
    shortTitle: "Radar Servo Control Model",
    category: "Radar Systems & Embedded Control",
    statusLabel: "Hardware Prototype · IMD Chennai",
    statusType: "hardware",
    featured: true,
    priorityTier: "primary",
    year: "2025",
    shortDescription:
      "Engineering scale model of a Doppler Weather Radar antenna pedestal built during my IMD Chennai internship, integrating ESP32 control, dual-axis actuation, slip-ring wiring, and a real-time web GUI.",
    fullOverview:
      "Developed during a hands-on summer internship at the India Meteorological Department (IMD), Regional Meteorological Centre, Chennai (May 15 – June 30, 2025), this project models the mechanical scan kinematics and control interface of a Doppler Weather Radar pedestal. An ESP32 microcontroller drives continuous azimuth rotation and elevation sweep while routing power and control signals through an integrated slip-ring assembly, paired with a browser-based GUI for scan visualization.",
    architectureNotes: [
      "Dual-axis pedestal kinematics supporting continuous 360° clockwise/counter-clockwise azimuth scan and -30° to +90° elevation tilt.",
      "Inline slip-ring assembly preventing cable wind-up across continuous 360° azimuth revolutions.",
      "ESP32 firmware handling motor/servo PWM drive commands and live telemetry feedback.",
      "Custom HTML/JavaScript/Chart.js web dashboard (`IMD_GUI-`) displaying live polar radar sweep, elevation profile, and signal sensitivity controls.",
    ],
    validationBoundary:
      "Functional bench-scale electromechanical model and web control interface developed as an educational engineering demonstration during the IMD Chennai internship; represents servo kinematics rather than full RF radar transmitter hardware.",
    technologies: [
      "ESP32",
      "Servo & Motor Control",
      "Slip-Ring Assembly",
      "HTML / JS / Chart.js",
      "Radar Kinematics",
    ],
    highlights: [
      "Continuous 360° azimuth and -30° to 90° elevation control model",
      "Mechanical slip-ring integration for uninterrupted pedestal rotation",
      "Open-source browser radar visualization GUI (`IMD_GUI-` on GitHub)",
    ],
    metrics: [
      { label: "Azimuth Axis", value: "360° Continuous", note: "Via slip-ring coupling" },
      { label: "Elevation Range", value: "-30° to +90°", note: "Controlled tilt sweep" },
      { label: "Controller", value: "ESP32", note: "Wi-Fi & PWM drive" },
      { label: "Institution", value: "IMD Chennai", note: "May–June 2025" },
    ],
    diagramKind: "radar-servo",
    repoUrl: "https://github.com/Kishore-VS/IMD_GUI-",
    gallery: [
      {
        src: "/images/projects/Project - Servo/IMG-20250630-WA0023.jpg",
        alt: "Kishore V S and team at India Meteorological Department Chennai",
        caption: "Internship team at IMD Regional Meteorological Centre, Chennai",
      },
      {
        src: "/images/projects/Project - Servo/IMG-20250630-WA0029.jpg",
        alt: "ESP32 and Arduino servo-ultrasonic bench wiring setup",
        caption: "Bench control wiring integrating microcontroller and actuator hardware",
      },
      {
        src: "/images/projects/Project - Servo/IMG_20250617_111925215_HDR.jpg",
        alt: "Regulated DC power supply bench testing at 4.91V and 24.0V",
        caption: "Dual-rail DC power supply bench validation (5V logic & 24V actuator rail)",
      },
    ],
    imageSlot: {
      src: "/images/projects/Project - Servo/IMG-20250630-WA0027.jpg",
      alt: "Doppler Weather Radar servo pedestal model and live IMD web control GUI",
      slotLabel: "IMD Chennai Prototype",
      slotHint:
        "Prototype photo at public/images/projects/Project - Servo/IMG-20250630-WA0027.jpg",
    },
  },
  {
    slug: "rehabsense",
    index: "PROJECT 03",
    title: "RehabSense",
    shortTitle: "RehabSense",
    category: "Embedded Systems & Biomedical Sensing",
    statusLabel: "Embedded Prototype · Renesas RA6E2",
    statusType: "hardware",
    featured: true,
    priorityTier: "primary",
    year: "2025",
    shortDescription:
      "Wearable rehabilitation monitoring and biofeedback platform on the ARM Cortex-M33 Renesas RA6E2 MCU running FreeRTOS, fusing MPU6050 kinematics, flex sensors, and surface EMG signals.",
    fullOverview:
      "RehabSense is a wearable monitoring architecture engineered on the Renesas RA6E2 (ARM Cortex-M33) microcontroller. Built atop FreeRTOS, the firmware coordinates multi-modal physiological and kinematic sensing—combining MPU6050 6-axis motion tracking, finger/joint flex sensors, and surface electromyography (EMG) acquisition—to monitor movement range and muscle activation patterns for rehabilitation biofeedback.",
    architectureNotes: [
      "Renesas RA6E2 (ARM Cortex-M33) executing deterministic FreeRTOS tasks for ADC sampling, I²C IMU polling, and telemetry output.",
      "MPU6050 inertial measurement unit capturing joint orientation and angular velocity during exercise repetitions.",
      "Flex sensor array quantifying finger/joint flexion angles alongside analog front-end surface EMG acquisition for muscle activation tracking.",
      "On-device filtering and structured biofeedback output visualizing posture compliance and exertion effort.",
    ],
    validationBoundary:
      "Implemented strictly as a wearable sensing, signal acquisition, and biofeedback monitoring prototype; no mechanical actuation, powered assistance, or clinical trials are claimed.",
    technologies: [
      "Renesas RA6E2",
      "ARM Cortex-M33",
      "FreeRTOS",
      "MPU6050 IMU",
      "Flex Sensors",
      "Surface EMG",
    ],
    highlights: [
      "Deterministic FreeRTOS task scheduling on Renesas RA6E2 MCU",
      "Synchronized EMG, flex, and 6-axis IMU biofeedback acquisition",
      "Strictly non-actuated monitoring and biofeedback architecture",
    ],
    metrics: [
      { label: "MCU Core", value: "Renesas RA6E2", note: "ARM Cortex-M33" },
      { label: "RTOS", value: "FreeRTOS", note: "Deterministic task pipeline" },
      { label: "Sensor Suite", value: "EMG + IMU + Flex" },
      { label: "Scope", value: "Monitoring & Biofeedback" },
    ],
    diagramKind: "rehabsense-flow",
    imageSlot: {
      src: "/images/projects/rehabsense.jpg",
      alt: "RehabSense Renesas RA6E2 wearable sensing prototype",
      slotLabel: "RehabSense Hardware Slot",
      slotHint:
        "Add Renesas RA6E2 wearable setup photo at public/images/projects/rehabsense.jpg",
    },
  },
  {
    slug: "wearable-gamified-rehabilitation-system",
    index: "PROJECT 04",
    title: "Wearable Gamified Rehabilitation System",
    shortTitle: "Gamified Rehab Wearable",
    category: "Wearable Healthcare & Interaction",
    statusLabel: "Hardware Prototype · Competition Recognized",
    statusType: "hardware",
    featured: true,
    priorityTier: "primary",
    year: "2025–2026",
    shortDescription:
      "Sensor-driven wearable rehabilitation system (RehabiHand) pairing ESP32 / VEGA ARIES motion and muscle sensing with interactive 3D visualization and gamified physiotherapy exercises.",
    fullOverview:
      "Repetitive physical therapy exercises often suffer from low patient adherence when progress feels abstract. Built under RehabiHand, this wearable healthcare system combines ESP32 and VEGA ARIES embedded sensing with interactive 3D arm/hand visualization, gamified browser experiences, and a Python desktop prototype—earning First Prize across two hackathons (IEEE-SB MITS Pegasus 4.0 and CarbonX Vegathon 2026).",
    architectureNotes: [
      "Wearable forearm/hand sensor module capturing physical motion and muscle-activity inputs via ESP32 and VEGA ARIES hardware paths.",
      "Real-time 3D arm/hand tracking visualizer translating joint movement into immediate visual feedback.",
      "Gamified exercise interfaces and companion Python desktop prototype encouraging consistent home rehabilitation engagement.",
    ],
    validationBoundary:
      "Collection of engineering prototypes and interactive rehabilitation experiments demonstrated at hackathons; not a clinically certified medical device.",
    technologies: [
      "ESP32 & VEGA ARIES",
      "Embedded Sensing",
      "3D Arm Tracking",
      "Gamified Web UI",
      "Python Prototype",
    ],
    highlights: [
      "First Prize winner at two national hackathons (IEEE Pegasus 4.0 & CarbonX Vegathon 2026)",
      "Real-time 3D arm/hand tracking feedback driven by wearable sensors",
      "Open-source prototypes published on GitHub (Rehabilitation-gamified)",
    ],
    diagramKind: "none",
    repoUrl: "https://github.com/vishal-r07/Rehabilitation-gamified",
    gallery: [
      {
        src: "/images/achievements/Iee Pegasus/0E0A6280.JPG",
        alt: "Team Tech Helios demonstrating the wearable rehabilitation hardware at IEEE-SB MITS Pegasus 4.0",
        caption: "Live hardware demonstration by Team Tech Helios at IEEE-SB MITS Pegasus 4.0",
      },
    ],
    imageSlot: {
      src: "/images/achievements/CDAC Trivandrum/IMG_20260308_130950626_HDR.jpg",
      alt: "Wearable Gamified Rehabilitation System with live 3D arm tracking interface",
      slotLabel: "Hardware & 3D Tracker",
      slotHint:
        "Prototype photo at public/images/achievements/CDAC Trivandrum/IMG_20260308_130950626_HDR.jpg",
    },
  },
  {
    slug: "asl-tutor-glove",
    index: "PROJECT 05",
    title: "ASL Tutor Glove",
    shortTitle: "ASL Tutor Glove",
    category: "Embedded Systems & Assistive Tech",
    statusLabel: "Completed Hardware Prototype",
    statusType: "hardware",
    featured: true,
    priorityTier: "primary",
    year: "2024–2025",
    shortDescription:
      "Sensor-instrumented glove combining multi-finger flex sensors, an MPU6050 IMU, embedded gesture recognition, and tactile haptic feedback to guide American Sign Language learning.",
    fullOverview:
      "The ASL Tutor Glove helps learners practice American Sign Language alphabet and gesture shapes independently. Multi-channel flex sensors capture individual finger bend profiles while an MPU6050 IMU tracks wrist orientation. Embedded firmware evaluates posture targets and triggers localized haptic feedback cues to confirm accurate gestures or prompt finger adjustments.",
    architectureNotes: [
      "Multi-finger resistive flex sensor voltage-divider channels calibrated per finger articulation range.",
      "MPU6050 accelerometer and gyroscope over I²C distinguishing static vs. orientation-dependent signs.",
      "Embedded threshold and posture comparison logic with tactile vibration motor haptic confirmation.",
    ],
    validationBoundary:
      "Completed hardware prototype engineered for gesture sensing and haptic posture guidance.",
    technologies: [
      "Flex Sensors",
      "MPU6050 IMU",
      "Embedded C/C++",
      "Gesture Recognition",
      "Haptic Feedback",
    ],
    highlights: [
      "Real-time finger flexion + wrist orientation sensing",
      "Closed-loop haptic posture cues for independent ASL practice",
    ],
    diagramKind: "asl-glove",
    imageSlot: {
      src: "/images/projects/asl-tutor-glove.jpg",
      alt: "ASL Tutor Glove hardware implementation with flex sensors and MPU6050",
      slotLabel: "ASL Glove Hardware Slot",
      slotHint:
        "Add glove hardware photo at public/images/projects/asl-tutor-glove.jpg",
    },
  },
  {
    slug: "veyra-health-wearable",
    index: "ARCHIVE 06",
    title: "VEYRA Health — Offline Wearable Monitor",
    shortTitle: "VEYRA Health",
    category: "Embedded Systems & Rural Health",
    statusLabel: "Completed Firmware & Hardware · GitHub",
    statusType: "hardware",
    featured: false,
    priorityTier: "archive",
    year: "2026",
    shortDescription:
      "Standalone ESP32-S3 wearable from Team Tech_Forge that hosts an offline Wi-Fi dashboard, learns personal pulse/SpO2/temperature baselines, and exports SHA-256 verified medical PDF reports.",
    fullOverview:
      "Engineered for high-risk rural communities with zero cloud dependency, VEYRA Health operates autonomously on an ESP32-S3. It acquires pulse, blood oxygen (MAX3010x), and skin temperature (TMP117 / BME680), maintains rolling history in flash and microSD storage, displays status on an OLED, supports SOS SMS location alerts via A7670C, and serves a local Wi-Fi portal (`VEYRA-01`) capable of generating SHA-256 verified PDF reports.",
    architectureNotes: [
      "ESP32-S3 dual-core firmware with SPIFFS web portal served directly at 192.168.4.1 without internet connectivity.",
      "Personal baseline scoring with 20 rolling readings and 20 anomaly logs persisted in flash + CSV microSD logging.",
      "Hardware integration across SSD1306 OLED, MAX3010x pulse oximeter, TMP117, BME680, GPS, and A7670C cellular SMS alert.",
    ],
    validationBoundary:
      "Open-source hardware and firmware prototype published on GitHub (`VEYRA_DB`); early warning symptom logic is an assistive triage prototype rather than a diagnostic medical device.",
    technologies: [
      "ESP32-S3",
      "Embedded C/C++",
      "MAX3010x / TMP117",
      "Offline Wi-Fi Web Server",
      "SHA-256 PDF Telemetry",
    ],
    highlights: [
      "Fully offline Wi-Fi hotspot (`VEYRA-01`) serving mobile diagnostics",
      "SHA-256 integrity-verified medical report export",
      "Complete open-source firmware and schematic layout in `VEYRA_DB`",
    ],
    diagramKind: "veyra-wearable",
    repoUrl: "https://github.com/Kishore-VS/VEYRA_DB",
    imageSlot: {
      src: "/images/projects/veyra-health.jpg",
      alt: "VEYRA Health offline wearable interface and hardware",
      slotLabel: "VEYRA Prototype Slot",
      slotHint: "Add VEYRA hardware photo at public/images/projects/veyra-health.jpg",
    },
  },
  {
    slug: "biomedical-waste-monitoring",
    index: "ARCHIVE 07",
    title: "Biomedical Waste Monitoring System",
    shortTitle: "Biomedical Waste Monitor",
    category: "Embedded Instrumentation",
    statusLabel: "Hardware Prototype · ESP32",
    statusType: "hardware",
    featured: false,
    priorityTier: "archive",
    year: "2025",
    shortDescription:
      "ESP32-based medical waste-bin monitoring enclosure combining TCS34725 color sensing, DHT11 environmental sensing, and local Wi-Fi web server telemetry.",
    fullOverview:
      "An embedded instrumentation prototype addressing safer hospital waste handling inside a custom yellow biomedical waste enclosure. Powered by an ESP32 Dev Module, the system reads internal optical color signatures via a TCS34725 sensor alongside ambient temperature and humidity from a DHT11 module, streaming live risk/status telemetry over an onboard Wi-Fi server.",
    architectureNotes: [
      "ESP32 Dev Module hosting a lightweight Wi-Fi status server alongside 115200-baud serial diagnostics.",
      "TCS34725 RGB color sensor positioned beneath the enclosure window for optical color/baseline monitoring.",
      "DHT11 sensor mounted on the bin housing for continuous temperature and humidity readout.",
    ],
    validationBoundary:
      "Bench-tested embedded prototype verified with live ESP32 serial and Wi-Fi sensor telemetry; intended as a hospital sanitation monitoring demonstrator.",
    technologies: [
      "ESP32",
      "TCS34725 Color Sensor",
      "DHT11 Sensor",
      "Wi-Fi Web Telemetry",
      "3D-Printed Enclosure",
    ],
    highlights: [
      "Integrated TCS34725 color and DHT11 environmental sensing on ESP32",
      "Live local Wi-Fi server telemetry and serial baseline logging",
    ],
    diagramKind: "none",
    gallery: [
      {
        src: "/images/projects/BioWaste/IMG_20251010_185439970_HDR.jpg",
        alt: "Top-down view of the biomedical waste bin interior and DHT11 sensor module",
        caption: "Top-down enclosure view showing internal optical aperture and DHT11 module",
      },
      {
        src: "/images/projects/BioWaste/IMG_20251010_185802412_HDR~2.jpg",
        alt: "Front profile of the yellow biomedical dustbin prototype with wiring",
        caption: "Custom biomedical dustbin housing with external environmental sensor wiring",
      },
    ],
    imageSlot: {
      src: "/images/projects/BioWaste/IMG_20251010_184908646_HDR.jpg",
      alt: "Biomedical Waste Monitoring System prototype in front of live ESP32 serial telemetry",
      slotLabel: "Hardware & Live Telemetry",
      slotHint:
        "Prototype photo at public/images/projects/BioWaste/IMG_20251010_184908646_HDR.jpg",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
