export interface PublicationItem {
  id: string;
  index: string;
  status: string;
  title: string;
  authors: string[];
  venue: string;
  publisher: string;
  year: string;
  doi?: string;
  url?: string;
  abstract: string;
  contribution: string;
  tags: string[];
}

export const RESEARCH_INTERESTS: string[] = [
  "Wearable & Conformal Textile Antennas",
  "Ultra-Wideband (UWB) Systems & Band-Notch Filtering",
  "Fractal Miniaturized Radiating Structures",
  "Split-Ring Resonators (SRR) & Frequency-Selective Surfaces",
  "Wireless Communication Front-Ends & Radar Kinematics",
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "ieee-wearable-fractal-antenna",
    index: "PUB 01 // IEEE CONFERENCE",
    status: "Published · IEEE Xplore",
    title:
      "Design and Analysis of Wearable Fractal Antenna on Jean Substrate for Wireless Applications",
    authors: ["Sampath T", "Jaijaganathbau J", "Surieya N", "Kishore V S"],
    venue:
      "2026 International Conference on Recent Advances in Electrical, Electronics, Ubiquitous Communication, and Computational Intelligence (RAEEUCCI)",
    publisher: "IEEE",
    year: "2026",
    doi: "10.1109/RAEEUCCI67649.2026.11504552",
    url: "https://ieeexplore.ieee.org/abstract/document/11504552",
    abstract:
      "Addresses the design and analysis of a compact multiband fractal antenna fabricated/modeled on a flexible denim (jeans) textile substrate with overall dimensions of 41.6 × 48.15 × 3.2 mm³. Operating across 3.35 GHz, 5.80 GHz, and 6.71 GHz, the fractal topology provides miniaturization while maintaining impedance matching and exhibiting gains of 5.66 dB, 4.72 dB, and 4.41 dB across the operating bands.",
    contribution:
      "Served as co-author and conference presenter at IEEE RAEEUCCI 2026—delivering the technical presentation on the denim-substrate fractal antenna architecture, tri-band operating behavior (3.35 GHz, 5.80 GHz, and 6.71 GHz), return-loss (S₁₁), gain, and radiation pattern evaluation, and defending the findings during technical session Q&A.",
    tags: [
      "Conference Presenter",
      "Wearable Antenna",
      "Fractal Geometry",
      "Denim Substrate",
      "3.35 / 5.80 / 6.71 GHz",
    ],
  },
  {
    id: "springer-silicon-carbon-anodes",
    index: "PUB 02 // SPRINGER JOURNAL",
    status: "Published · Springer Nature",
    title:
      "Silicon-carbon composite anodes for high-energy lithium-ion batteries: challenges, design strategies, and recent advances",
    authors: [
      "Kishore V.S",
      "R. Praveen Surya",
      "J. Vinoth Kumar",
      "Munusamy Settu",
      "Prabu S",
      "Nithish Kumar M",
      "Tamilselvi Arumugam",
    ],
    venue: "Journal of Solid State Electrochemistry, Vol. 30, Issue 9, pp. 3007–3032",
    publisher: "Springer Nature",
    year: "2026",
    doi: "10.1007/s10008-026-06627-8",
    url: "https://link.springer.com/article/10.1007/s10008-026-06627-8",
    abstract:
      "Comprehensive review examining electrochemical behavior, lithiation-induced volume expansion, solid-electrolyte interphase (SEI) stability, and mechanical fracture in silicon-carbon (Si-C) composite anodes, evaluating core-shell, yolk-shell, engineered carbon matrices, polymer coatings, binder chemistry, and prelithiation strategies.",
    contribution:
      "First author: led literature synthesis, structural architecture categorization across Si-C composite designs, and technical manuscript preparation.",
    tags: ["First Author", "Materials & Energy Storage", "Review Article", "Journal Publication"],
  },
  {
    id: "ongoing-uwb-notch-study",
    index: "STUDY 03 // ONGOING EM RESEARCH",
    status: "Active Simulation Work (Unpublished)",
    title:
      "Compact Planar UWB Monopole Antenna with Dual C-Slot and SRR Band-Notch Characteristics",
    authors: ["Kishore V S"],
    venue: "Electromagnetic Simulation & Design Investigation — CST Microwave Studio",
    publisher: "Ongoing Research Work",
    year: "2025–2026",
    abstract:
      "Investigates compact planar monopole geometry integrated with C-slot and Split-Ring Resonator structures to realize dual rejection notches targeting 2.4 GHz and 5.8 GHz interference bands within an ultra-wideband passband.",
    contribution:
      "Independent geometry formulation, parametric electromagnetic sweeps, surface current distribution inspection, and S-parameter / gain analysis in CST Microwave Studio.",
    tags: ["UWB", "Dual Band-Notch", "C-Slot", "SRR", "CST Microwave Studio"],
  },
];
