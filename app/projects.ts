import binge from "../public/images/binge.webp";
import almadina from "../public/images/almadina.webp";
import saitech from "../public/images/saitech.webp";
import kyocera from "../public/images/kyocera.webp";
import krishnaveni from "../public/images/krishnaveni.webp";

export const projects = [
  {
    name: "Binge Heaven",
    preview: binge,
    category: "Entertainment",
    description: "A private theatre booking website for birthdays, parties, and special occasions.",
    website: "https://bingeheaven.in",
    stack: ["Next.js", "Tailwind CSS"],
  },
  {
    name: "Al-Madina Computers",
    preview: almadina,
    category: "Local business",
    description: "A website for a Kurnool computer shop offering repairs, hardware, and custom builds.",
    website: "https://almadhinacomputers.vercel.app/",
    stack: ["Next.js", "Tailwind CSS"],
  },
  {
    name: "SaiTech",
    preview: saitech,
    category: "Smart home",
    description: "A smart home presentation site covering automation, lighting, comfort, security, and Wi-Fi solutions.",
    website: "https://saitechhomeautomation.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Saitech Kyocera Services",
    preview: kyocera,
    category: "Office technology",
    description: "A Kyocera printer and photocopier services website with product discovery and contact information.",
    website: "https://saitechkyocera.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Krishnaveni Group of Institutions",
    preview: krishnaveni,
    category: "Education",
    description: "A group website for two ITIs and Talent School, with campus pages, admissions information, and a content management demo.",
    website: "https://krishnaveniedu.vercel.app/",
    stack: ["React", "Vite", "CMS"],
  },
];
