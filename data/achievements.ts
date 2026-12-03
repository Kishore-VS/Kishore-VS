export interface AchievementItem {
  id: string;
  award: string;
  competition: string;
  category?: string;
  year?: string;
  project?: string;
  institution?: string;
  prize?: string;
  description: string;
  imageSlot?: {
    src: string;
    alt: string;
    slotLabel: string;
    slotHint: string;
  };
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ieee-sb-mits-pegasus-4",
    award: "First Prize",
    competition: "IEEE-SB MITS Pegasus 4.0",
    category: "Hardware Track · 24-Hour National Hackathon",
    institution: "Muthoot Institute of Technology and Science (MITS), Kochi",
    description:
      "Awarded First Prize in the Hardware Track of IEEE-SB MITS Pegasus 4.0 for wearable embedded sensing, practical hardware implementation, and live prototype demonstration.",
    imageSlot: {
      src: "/images/achievements/Iee Pegasus/0E0A6574.JPG",
      alt: "Kishore V S receiving the IEEE-SB MITS Pegasus 4.0 First Prize Certificate of Achievement",
      slotLabel: "Award Ceremony Photo",
      slotHint: "Photo at public/images/achievements/Iee Pegasus/0E0A6574.JPG",
    },
  },
  {
    id: "carbonx-vegathon-2026",
    award: "First Prize",
    competition: "CarbonX Vegathon 2026",
    category: "Team – 4 : Tech Helios",
    year: "2026",
    institution: "CDAC & RSET Innovation (Rajagiri School of Engineering & Technology)",
    description:
      "Secured First Prize at CarbonX Vegathon 2026 as Team Tech Helios (Chennai Institute of Technology) with our wearable upper-limb rehabilitation sensing and live 3D tracking prototype.",
    imageSlot: {
      src: "/images/achievements/CDAC Trivandrum/IMG_20260308_160924918_HDR_AE.jpg",
      alt: "First Prize stage announcement for Team Tech Helios (Kishore V S) at CarbonX Vegathon 2026",
      slotLabel: "Stage Award Announcement",
      slotHint:
        "Photo at public/images/achievements/CDAC Trivandrum/IMG_20260308_160924918_HDR_AE.jpg",
    },
  },
  {
    id: "tgf-2-finalist",
    award: "Finalist",
    competition: "TGF 2.0",
    description:
      "Selected as a Finalist in TGF 2.0 following multi-round technical evaluation of prototype architecture and hardware execution.",
  },
  {
    id: "aidc-talk-free",
    award: "Finalist",
    competition: "All India Developers Challenge",
    project: "Talk Free",
    description:
      "Reached the Finals of the All India Developers Challenge with the Talk Free project, advancing through national-level screening.",
  },
  {
    id: "innovfest-25",
    award: "Participation & Project Recognition",
    competition: "INNOVFEST'25",
    year: "2025",
    description:
      "Exhibited engineering hardware prototypes at INNOVFEST'25, receiving project recognition during technical review sessions.",
  },
];
