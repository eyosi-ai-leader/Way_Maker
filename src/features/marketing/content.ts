export const marqueeItems = [
  "Agriculture & Processing",
  "Healthcare",
  "Energy",
  "Finance",
  "AI, Technology & Media",
  "Construction",
  "Maritime",
  "Capital Markets",
  "Scholarships",
  "Church Partnerships",
  "Incubation",
];

export type ConsultingTab = {
  id: string;
  label: string;
  title: string;
  description: string;
  chips: string[];
};

export const consultingTabs: ConsultingTab[] = [
  {
    id: "business",
    label: "Business & Sector",
    title: "Business & Sector Consulting",
    description: "Guidance and market-entry support for sustainable enterprises in:",
    chips: [
      "Agriculture & Processing",
      "Healthcare & Life Sciences",
      "Energy",
      "Finance",
      "AI, Technology & Media",
      "Construction",
      "Maritime",
      "Capital Markets & Trading",
    ],
  },
  {
    id: "professional",
    label: "Professional Placement",
    title: "Professional Placement",
    description: "Connecting skilled professionals with purposeful career opportunities in:",
    chips: ["Healthcare", "Engineering", "Social Work", "Finance & Management"],
  },
  {
    id: "students",
    label: "Student Pathways",
    title: "Student Pathways",
    description: "Supporting the next generation of leaders through academic placement:",
    chips: ["Full Scholarships", "Partial Scholarships"],
  },
];

export const resources = [
  {
    icon: "❝",
    title: "Stories",
    description: "Testimonies of transformation, redemptive business, and impact from the field.",
  },
  {
    icon: "✉",
    title: "News",
    description: "Updates on regional initiatives, open opportunities, and global partnerships.",
  },
  {
    icon: "▤",
    title: "Library",
    description:
      "Curated guides, research papers, and training materials on faith-driven enterprise and cross-cultural placement.",
  },
];

export const hubItems = [
  {
    title: "Tech, Fintech & Creative",
    description: "Digital solutions, financial inclusion tools, and media ventures.",
  },
  {
    title: "Agribusiness, Food Processing & Biotech",
    description: "Value-chain development and sustainable food systems.",
  },
  {
    title: "Manufacturing",
    description: "Local production and industrial capacity building.",
  },
  {
    title: "Other Ventures",
    description: "Emerging high-impact initiatives tailored to local needs.",
  },
];

export const approachSteps = [
  {
    number: "01",
    title: "Consult & Partner",
    description: "We work with local and global churches to understand needs and open doors.",
  },
  {
    number: "02",
    title: "Connect & Place",
    description:
      "We link capital, talent, and students with strategic pathways across key sectors.",
  },
  {
    number: "03",
    title: "Launch & Scale",
    description: "The Way Maker Hub incubates ventures that build lasting, local impact.",
  },
];

export const contactTopics: string[] = [
  "Business & Sector Consulting",
  "Professional Placement",
  "Student Pathways",
  "Partnership",
];