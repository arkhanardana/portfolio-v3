export const socials = [
  { name: "GitHub", href: "https://github.com/arkhanardana" },
  { name: "Instagram", href: "https://www.instagram.com/arkhanardna/" },
  { name: "Linkedin", href: "" },
];

interface Projects {
  id: number;
  name: string;
  description: string;
  href: string;
  image: string;
  bgImage: string;
  frameworks: { id: number; name: string }[];
}

export const projects: Projects[] = [
  {
    id: 1,
    name: "Noto",
    description: "A Todo List website with authentication features.",
    href: "https://noto-inky.vercel.app/",
    image: "/noto.png",
    bgImage: "/noto.png",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Typescript" },
      { id: 3, name: "Supabase" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Better Auth" },
    ],
  },
  {
    id: 2,
    name: "Technomart",
    description: "A simple E-commerce website with admin dashboard and payment gateway.",
    href: "https://github.com/arkhanardana/technomart",
    image: "/technomart.png",
    bgImage: "/technomart.png",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Typescript" },
      { id: 3, name: "Lucia" },
      { id: 4, name: "Tailwind CSS" },
      { id: 5, name: "Supabase" },
      { id: 6, name: "Xendit" },
    ],
  },
  {
    id: 3,
    name: "Creative Prompt",
    description: "A SaaS platform that enables users to create and share AI-powered prompts.",
    href: "https://prompt-creative.vercel.app/",
    image: "/project1.png",
    bgImage: "/project1.png",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Tailwind CSS" },
      { id: 3, name: "MongoDB" },
      { id: 4, name: "Auth.js" },
    ],
  },
  {
    id: 4,
    name: "Websitein",
    description: "A company profile website providing information about services and offerings.",
    href: "https://websitein-dev.vercel.app/",
    image: "/pro2.png",
    bgImage: "/pro2.png",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "Tailwind CSS" },
      { id: 4, name: "Shadcn UI" },
    ],
  },
  {
    id: 5,
    name: "Satu Langkah",
    description:
      "A SaaS platform that connects users with investors for discovering promising projects.",
    href: "https://github.com/arkhanardana/satu-langkah",
    image: "/pro3.png",
    bgImage: "/pro3.png",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "Tailwind CSS" },
      { id: 4, name: "Shadcn UI" },
    ],
  },
  {
    id: 6,
    name: "Es Teler Sultan Nafadh",
    description:
      "A profile website for a local UMKM to showcase identity, services, and key business info.",
    href: "https://estelersultannafadh.vercel.app/",
    image: "/pro4.png",
    bgImage: "/pro4.png",
    frameworks: [
      { id: 1, name: "HTML" },
      { id: 2, name: "JavaScript" },
      { id: 3, name: "Tailwind CSS" },
    ],
  },
  {
    id: 7,
    name: "Al-Qorni",
    description:
      "A profile website for Majelis Ta'lim Al-Qorni to highlight activities and community engagement.",
    href: "https://alqorni.vercel.app/",
    image: "/pro5.png",
    bgImage: "/pro5.png",
    frameworks: [
      { id: 1, name: "HTML" },
      { id: 2, name: "CSS" },
      { id: 3, name: "JavaScript" },
    ],
  },
  {
    id: 8,
    name: "Yufa Grape",
    description: "A profile website for Yufa Grape to showcase products and services.",
    href: "https://yufagrape.my.id/",
    image: "/yufa.png",
    bgImage: "/yufa.png",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Tailwind CSS" },
      { id: 3, name: "TypeScript" },
    ],
  },
  {
    id: 9,
    name: "Masjid Al Huda Rendeng Kulon",
    description: "A profile website for Masjid Al Huda Rendeng Kulon",
    href: "https://masjid-alhuda-rendcom.vercel.app/",
    image: "/alhuda.png",
    bgImage: "/alhuda.png",
    frameworks: [
      { id: 1, name: "Astro.js" },
      { id: 2, name: "Tailwind CSS" },
      { id: 3, name: "TypeScript" },
    ],
  },
];
