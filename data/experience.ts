export interface ExperienceEntry {
  id: string;
  order: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  repoUrl?: string;
}

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: "titan-placement-internship",
    order: "01",
    organization: "Titan Company Limited",
    role: "Placement Intern — Manufacturing & Industrial Automation",
    period: "Placement Internship (Dates editable in data/experience.ts)",
    location: "Industrial Manufacturing Facility",
    type: "Industrial Automation & Inspection",
    summary:
      "Gained practical exposure to high-precision industrial manufacturing environments, industrial sensor architectures, automated control loops, and automated visual quality inspection workflows.",
    highlights: [
      "Observed and studied production-line manufacturing systems and industrial sensing instrumentation.",
      "Gained exposure to industrial automation stacks across PLC, HMI, and SCADA supervisory architectures.",
      "Explored vision-based inspection concepts applied to component verification and quality assurance.",
    ],
    technologies: [
      "Industrial Sensors",
      "PLC / HMI / SCADA",
      "Industrial Automation",
      "Vision Inspection Concepts",
    ],
  },
  {
    id: "imd-chennai-internship",
    order: "02",
    organization: "India Meteorological Department (IMD)",
    role: "Summer Intern — Doppler Weather Radar Systems",
    period: "May 15 – June 30, 2025",
    location: "Regional Meteorological Centre, Chennai",
    type: "Radar & Electromechanical Systems",
    summary:
      "Completed technical internship training focused on Doppler Weather Radar system architecture and engineered a functional scale servo-control and browser telemetry model of a radar antenna pedestal.",
    highlights: [
      "Studied operational Doppler Weather Radar principles, antenna scanning regimes, and signal chain fundamentals.",
      "Designed and built a scale radar pedestal servo model driven by an ESP32 microcontroller.",
      "Integrated continuous 360° azimuth rotation using slip-ring wiring and elevation sweep actuation (-30° to +90°).",
      "Developed a web-based radar control and visualization interface (`IMD_GUI-`) for live axis control.",
    ],
    technologies: [
      "Doppler Weather Radar",
      "ESP32",
      "Servo & Motor Actuation",
      "Slip-Ring Integration",
      "Web Telemetry GUI",
    ],
    repoUrl: "https://github.com/Kishore-VS/IMD_GUI-",
  },
];
