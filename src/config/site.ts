export const siteConfig = {
  name: "Way Maker",
  tagline: "Preparing the Way in the Nations",
  title: "Way Maker – Preparing the Way in the Nations",
  description:
    "We consult and partner with churches to unlock educational, professional, and business opportunities in the hardest-to-reach places on earth.",
  logo: "/logo.png", // file inside /public
  email: "info@waymaker.com",
  phone: "+251 9XX XXX XXX",
  whatsapp: "+251 9XX XXX XXX",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Consulting", href: "#consulting" },
  { label: "Resources", href: "#resources" },
  { label: "The Hub", href: "#hub" },
  { label: "Contact", href: "#contact" },
] as const;