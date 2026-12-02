// Central company configuration. Change values here to rebrand the whole site.
// Items marked [PLACEHOLDER] must be replaced with real details before launch.

export const site = {
  name: "Handled.",
  shortName: "Handled",
  tagline: "See your new website before you pay.",
  altTagline: "We build it. You run your business.",
  description:
    "Handled. builds websites, booking and ordering systems, and simple automations for local businesses in Metro Manila. We design a free preview of your site first, so you see it before you pay.",
  url: "https://handled.vercel.app", // [PLACEHOLDER] set to the real Vercel address once deployed
  email: "hello@example.com", // [PLACEHOLDER]
  phone: "+63 900 000 0000", // [PLACEHOLDER]
  location: "Manila, Philippines", // [PLACEHOLDER] adjust as needed
  hours: "Monday to Friday, 9:00 AM – 6:00 PM (PHT)", // [PLACEHOLDER]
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
