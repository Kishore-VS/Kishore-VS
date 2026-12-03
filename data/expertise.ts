export interface ExpertiseCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  primary?: boolean;
  capabilities: string[];
  tools: string[];
}

export const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    id: "rf-antenna",
    code: "DOMAIN 01 // PRIMARY FOCUS",
    title: "RF & Antenna Engineering",
    subtitle:
      "Planar radiating structures, electromagnetic simulation, and frequency-selective wireless architectures.",
    primary: true,
    capabilities: [
      "Antenna design and simulation",
      "Planar and wearable antenna concepts",
      "Ultra-Wideband (UWB) antenna systems",
      "Filtering and frequency-selective structures (C-slot, SRR)",
      "Electromagnetic simulation & S-parameter interpretation",
      "Wireless communication fundamentals",
    ],
    tools: [
      "CST Microwave Studio",
      "Planar Monopole Geometry",
      "Fractal Radiators",
      "Split-Ring Resonators",
      "Textile Substrates",
    ],
  },
  {
    id: "embedded",
    code: "DOMAIN 02 // HARDWARE",
    title: "Embedded Systems",
    subtitle:
      "Real-time microcontroller architectures, physiological sensing, and electromechanical integration.",
    capabilities: [
      "ESP32 & ESP32-S3 wireless hardware development",
      "Renesas RA6E2 (ARM Cortex-M33) with FreeRTOS",
      "Arduino-based rapid prototyping (UNO / UNO Q)",
      "Multi-sensor integration (IMU, flex, EMG, pulse/SpO2)",
      "Hardware interfacing (I²C, UART, SPI, slip-rings, servos)",
      "Embedded firmware architecture & telemetry",
    ],
    tools: [
      "ESP32",
      "Renesas RA6E2",
      "FreeRTOS",
      "MPU6050",
      "Flex & EMG Sensors",
      "Arduino UNO Q",
    ],
  },
  {
    id: "programming",
    code: "DOMAIN 03 // SOFTWARE",
    title: "Programming & Development",
    subtitle:
      "Low-level firmware implementation paired with lightweight web control dashboards.",
    capabilities: [
      "C and C++ programming fundamentals",
      "Deterministic embedded firmware development",
      "HTML, CSS, and JavaScript web control interfaces",
      "Hardware-software integration and serial/Wi-Fi bridges",
    ],
    tools: [
      "C",
      "C++",
      "Embedded C",
      "HTML / CSS / JS",
      "Web Control GUIs",
      "Chart.js",
    ],
  },
  {
    id: "creative",
    code: "DOMAIN 04 // VISUAL MEDIA",
    title: "Creative Skills",
    subtitle:
      "Editorial graphic design, poster composition, and motion-driven visual storytelling.",
    capabilities: [
      "Graphic and poster designing in Canva",
      "Adobe Photoshop & Illustrator fundamentals",
      "Video editing and pacing in Adobe Premiere Pro",
      "Technical visual communication & media production",
    ],
    tools: [
      "Canva",
      "Adobe Premiere Pro",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Poster Layout",
    ],
  },
];
