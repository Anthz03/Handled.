// Central company configuration. Change values here to rebrand the whole site.
// Items marked [PLACEHOLDER] must be replaced with real details before launch.

export const site = {
  name: "Handled.",
  shortName: "Handled",
  tagline: "See your new website before you pay.",
  altTagline: "We build it. You run your business.",
  description:
    "Handled. builds websites, booking and ordering systems, and simple automations for local businesses in Metro Manila. We design a free preview of your site first, so you see it before you pay.",
  url: "https://handled-rosy.vercel.app",
  email: "kyleanthiny7@gmail.com", // main contact: header, footer, privacy, terms
  phone: "+63 920 946 9837",
  location: "Vito Cruz, Taft Avenue, Manila",
  hours: "Anytime",
  // Both founders, listed on the contact page
  contacts: [
    { name: "Kyle Anthony T. Magalona", email: "kyleanthiny7@gmail.com", phone: "+63 920 946 9837" },
    { name: "Jed Lawrence Engbino", email: "jedlawrence.engbino@gmail.com", phone: "+63 949 825 3671" },
  ],
  socials: {
    facebook: "#", // [PLACEHOLDER]
    linkedin: "#", // [PLACEHOLDER]
    instagram: "#", // [PLACEHOLDER]
    messenger: "", // [PLACEHOLDER] e.g. "https://m.me/yourpage". The Messenger button stays hidden while this is empty.
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Team", href: "/team" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

// The placeholder email and phone are never shown; each spot falls back to the contact page or Messenger.
export const hasEmail = !site.email.endsWith("@example.com");
export const hasPhone = !site.phone.includes("900 000 0000");
