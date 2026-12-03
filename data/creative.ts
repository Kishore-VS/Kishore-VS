export type CreativeCategory =
  | "All"
  | "Graphic & Poster"
  | "Video Editing"
  | "Photography";

export interface CreativeWorkItem {
  id: string;
  title: string;
  category: Exclude<CreativeCategory, "All">;
  medium: string;
  year: string;
  aspectRatio: "4/5" | "16/10" | "1/1";
  description: string;
  tools: string[];
  externalUrl?: string;
  youtubeId?: string;
  slides?: string[];
  imageSlot: {
    src: string;
    alt: string;
    slotLabel: string;
    slotHint: string;
  };
}

export const CREATIVE_CHANNELS = {
  youtubeChannelUrl: "https://www.youtube.com/@kicha_exe",
  youtubeHandle: "@kicha_exe",
  instagramUrl: "https://www.instagram.com/kichaboyyy/",
  instagramHandle: "@kichaboyyy",
};

export const CREATIVE_CATEGORIES: CreativeCategory[] = [
  "All",
  "Graphic & Poster",
  "Video Editing",
  "Photography",
];

export const CREATIVE_WORKS: CreativeWorkItem[] = [
  {
    id: "xiangqi-poster-carousel",
    title: "Xiàngqí (Chinese Chess) 5-Slide Cultural Carousel",
    category: "Graphic & Poster",
    medium: "Editorial Instagram Carousel · Hànyǔ Yuán (CIT)",
    year: "2025",
    aspectRatio: "4/5",
    description:
      "Five-slide educational visual carousel created for Hànyǔ Yuán (CIT Mandarin Club), explaining Xiangqi board anatomy (9×10 grid, river, palace) and piece movement rules through bold color blocking, custom illustration framing, and typographic hierarchy.",
    tools: ["Canva", "Adobe Illustrator", "Carousel Layout"],
    slides: [
      "/images/creative/Poster Design/Chess/1.png",
      "/images/creative/Poster Design/Chess/2.png",
      "/images/creative/Poster Design/Chess/3.png",
      "/images/creative/Poster Design/Chess/4.png",
      "/images/creative/Poster Design/Chess/5.png",
    ],
    imageSlot: {
      src: "/images/creative/Poster Design/Chess/1.png",
      alt: "Xiàngqí Chinese Chess showcase poster slide 1 for Hànyǔ Yuán CIT",
      slotLabel: "Poster Carousel (5 Slides)",
      slotHint: "Slides located in public/images/creative/Poster Design/Chess/",
    },
  },
  {
    id: "hanyu-yuan-recruitment-poster",
    title: "Hànyǔ Yuán — Mandarin Club Recruitment Poster",
    category: "Graphic & Poster",
    medium: "A4 Print & Digital QR Poster",
    year: "2025",
    aspectRatio: "4/5",
    description:
      "Symmetrical A4 club onboarding poster uniting traditional architectural motifs, centered QR call-to-action, and crisp display serif typography.",
    tools: ["Canva", "Adobe Photoshop", "Print Layout"],
    imageSlot: {
      src: "/images/creative/Poster Design/Red and Gold Traditional Chinese Background A4 Document.png",
      alt: "Join Hànyǔ Yuán The Mandarin Club A4 QR recruitment poster",
      slotLabel: "A4 Club Poster",
      slotHint: "Poster at public/images/creative/Poster Design/",
    },
  },
  {
    id: "hanyu-yuan-diwali-post",
    title: "Hànyǔ Yuán — Bilingual Diwali Greeting",
    category: "Graphic & Poster",
    medium: "Social Campaign Graphic",
    year: "2025",
    aspectRatio: "4/5",
    description:
      "Festive bilingual social post combining clean white negative space, floral framing, and balanced typographic contrast for Chennai Institute of Technology's Mandarin Club.",
    tools: ["Canva", "Visual Composition"],
    imageSlot: {
      src: "/images/creative/Poster Design/Orange and Gold Illustrative Happy Diwali Instagram Post.png",
      alt: "Hànyǔ Yuán festive Happy Diwali bilingual social post",
      slotLabel: "Festive Social Post",
      slotHint: "Artwork at public/images/creative/Poster Design/",
    },
  },
  {
    id: "video-edit-fast-pace",
    title: "Fast-Pace Kinetic Edit (Assignment 2)",
    category: "Video Editing",
    medium: "High-Tempo Rhythm & Beat-Cut Reel",
    year: "2025",
    aspectRatio: "16/10",
    description:
      "High-energy sequence focused on tight rhythmic cutting, speed ramping, and crisp visual momentum.",
    tools: ["Adobe Premiere Pro", "Beat Sync", "Speed Ramping"],
    youtubeId: "BBH_OIUKm5s",
    externalUrl: "https://www.youtube.com/watch?v=BBH_OIUKm5s",
    imageSlot: {
      src: "https://i.ytimg.com/vi/BBH_OIUKm5s/hqdefault.jpg",
      alt: "Fast-Pace Video Editing thumbnail from @kicha_exe",
      slotLabel: "YouTube Edit",
      slotHint: "YouTube @kicha_exe",
    },
  },
  {
    id: "video-edit-slow-pace",
    title: "Slow-Pace Atmospheric Study (Assignment 2)",
    category: "Video Editing",
    medium: "Deliberate Pacing & Mood Cut",
    year: "2025",
    aspectRatio: "16/10",
    description:
      "Contrasting slow-pace narrative edit emphasizing breathing room, atmospheric transitions, and restrained color mood.",
    tools: ["Adobe Premiere Pro", "Pacing", "Color Grading"],
    youtubeId: "jYFanLDz7aY",
    externalUrl: "https://www.youtube.com/watch?v=jYFanLDz7aY",
    imageSlot: {
      src: "https://i.ytimg.com/vi/jYFanLDz7aY/hqdefault.jpg",
      alt: "Slow-Pace Video Editing thumbnail from @kicha_exe",
      slotLabel: "YouTube Edit",
      slotHint: "YouTube @kicha_exe",
    },
  },
  {
    id: "video-edit-assignment-3",
    title: "Narrative Sequencing Cut (Assignment 3)",
    category: "Video Editing",
    medium: "Storytelling & Sound Design Cut",
    year: "2025",
    aspectRatio: "16/10",
    description:
      "Structured multi-scene edit balancing visual storytelling, audio transitions, and narrative flow.",
    tools: ["Adobe Premiere Pro", "Audio Layering", "Visual Storytelling"],
    youtubeId: "pUQTWa_uhNc",
    externalUrl: "https://www.youtube.com/watch?v=pUQTWa_uhNc",
    imageSlot: {
      src: "https://i.ytimg.com/vi/pUQTWa_uhNc/hqdefault.jpg",
      alt: "Assignment 3 Video Editing thumbnail from @kicha_exe",
      slotLabel: "YouTube Edit",
      slotHint: "YouTube @kicha_exe",
    },
  },
  {
    id: "video-edit-assignment-4",
    title: "Visual Craft Showcase (Assignment 4)",
    category: "Video Editing",
    medium: "Short-Form Edit · @kicha_exe",
    year: "2025",
    aspectRatio: "16/10",
    description:
      "Refined edit integrating clean cut timing, frame selection, and cohesive tonal grading.",
    tools: ["Adobe Premiere Pro", "Color Grading", "Motion Timing"],
    youtubeId: "D_E5jKbnBkY",
    externalUrl: "https://www.youtube.com/watch?v=D_E5jKbnBkY",
    imageSlot: {
      src: "https://i.ytimg.com/vi/D_E5jKbnBkY/hqdefault.jpg",
      alt: "Assignment 4 Video Editing thumbnail from @kicha_exe",
      slotLabel: "YouTube Edit",
      slotHint: "YouTube @kicha_exe",
    },
  },
  {
    id: "roads-of-chennai-photography",
    title: "Roads Of சென்னை — Madras Day Series",
    category: "Photography",
    medium: "Street Photography Carousel · @kichaboyyy",
    year: "2025",
    aspectRatio: "1/1",
    description:
      "Madras Day street photography carousel capturing Chennai's roads, flyover geometry, and foliage, paired with bilingual English–Tamil title framing.",
    tools: ["Street Photography", "Typography Overlay", "Motorola Edge 50"],
    externalUrl: "https://www.instagram.com/p/DNqTEw2y56W/?img_index=1",
    imageSlot: {
      src: "/images/creative/chennai-roads-madras-day.jpg",
      alt: "Roads Of சென்னை Madras Day street photography carousel cover by Kishore V S",
      slotLabel: "Instagram Photo Series",
      slotHint: "Saved from instagram.com/p/DNqTEw2y56W/",
    },
  },
];
