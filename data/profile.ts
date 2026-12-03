export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "linkedin" | "github" | "email" | "ieee" | "springer";
}

export interface MediaSlotConfig {
  src: string;
  alt: string;
  slotTitle: string;
  slotHint: string;
  aspectRatio: string;
  caption?: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  descriptor: string;
  heroStatement: string;
  heroSubStatement: string;
  location: string;
  institution: string;
  department: string;
  email: string;
  availabilityNote: string;
  portraitSlot: MediaSlotConfig;
  about: {
    lead: string;
    paragraphs: string[];
    pillars: {
      code: string;
      title: string;
      summary: string;
    }[];
  };
  socials: SocialLink[];
}

export const PROFILE: ProfileData = {
  name: "Kishore V S",
  monogram: "KVS",
  descriptor:
    "Electronics & Communication(Advanced Communication Technology) | RF & Antenna Engineering | Wireless Communication",
  heroStatement:
    "Designing planar, fractal, and band-notched radiating structures where electromagnetic theory meets physical hardware.",
  heroSubStatement:
    "Exploring RF systems, radar mechanics, and deterministic embedded platforms alongside disciplined visual communication.",
  location: "Chennai, Tamil Nadu, India",
  institution: "Chennai Institute of Technology",
  department: "Department of Electronics & Communication(Advanced Communication Technology)",
  email: "kishorevs1247@gmail.com",
  availabilityNote:
    "Open to RF & Antenna engineering roles, embedded hardware research collaborations, and wireless communication projects.",
  portraitSlot: {
    src: "/images/profile/IMG_20250812_161040244_HDR_PORTRAIT~2.jpg",
    alt: "Kishore V S",
    slotTitle: "Personal Portrait",
    slotHint:
      "Portrait in natural greenery setting.",
    aspectRatio: "4/5",
    caption: "Kishore V S · Chennai",
  },
  about: {
    lead: "An Electronics & Communication(Advanced Communication Technology) student interested in the intersection of electromagnetic engineering, antenna design, wireless communication and practical hardware development.",
    paragraphs: [
      "My academic and engineering work in the Department of Electronics and Communication Engineering at Chennai Institute of Technology centers on how electromagnetic structures behave in constrained physical environments—from planar ultra-wideband radiators with targeted band-rejection slots to flexible textile-substrate fractal antennas for conformal wireless links.",
      "Rather than keeping design purely theoretical, I bridge simulation workflows in CST Microwave Studio with real-world embedded systems and instrumentation. During my internship at the India Meteorological Department (IMD) in Chennai, I built a scale servo-control and web telemetry model for Doppler Weather Radar positioning, pairing ESP32 firmware with continuous slip-ring mechanics and a browser-based azimuth-elevation interface.",
      "Across embedded platforms including Renesas RA6E2 (ARM Cortex-M33 with FreeRTOS), ESP32-S3, and dual-processor Arduino architectures, I focus on deterministic sensor acquisition, hardware-software interfacing, and human-centered medical or assistive instrumentation. Complementing my engineering work, I practice graphic design, poster composition, and video editing in Adobe Premiere Pro and Canva to communicate complex technical ideas with visual clarity.",
    ],
    pillars: [
      {
        code: "01 // EM & RF",
        title: "Antenna & Electromagnetic Design",
        summary:
          "Planar UWB monopoles, dual band-notch filtering structures, and textile wearable fractal geometries.",
      },
      {
        code: "02 // EMBEDDED",
        title: "Deterministic Hardware Systems",
        summary:
          "FreeRTOS firmware on Renesas RA6E2, ESP32 telemetry interfaces, sensor fusion, and actuator/servo control.",
      },
      {
        code: "03 // MEDIA",
        title: "Visual & Editorial Execution",
        summary:
          "Poster composition, technical layout systems, and rhythmic video editing for engineering storytelling.",
      },
    ],
  },
  socials: [
    {
      label: "Email",
      href: "mailto:kishorevs1247@gmail.com",
      handle: "kishorevs1247@gmail.com",
      platform: "email",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kishore-v-s",
      handle: "linkedin.com/in/kishore-v-s",
      platform: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/Kishore-VS",
      handle: "github.com/Kishore-VS",
      platform: "github",
    },
  ],
};
