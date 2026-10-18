/**
 * Site settings — change these to update the whole website.
 */
export const site = {
  name: "Wiftly",
  company: "[Company name]",
  description:
    "Make a wishlist, share it with friends, and get gifts you’ll love. No more guessing.",
  tagline: "Make a wishlist, share it with friends, and get gifts you’ll love.",

  links: {
    download: "#", // your App Store / Google Play page
    about: "#",
    contact: "#", // e.g. "mailto:hello@yourdomain.com"
    careers: "#",
    terms: "#",
    privacy: "#",
    drawRules: "#",
  },

  /** When the monthly draw happens (drives the countdown). */
  draw: {
    dayOfMonth: "last" as number | "last", // a date such as 1 or 15, or "last" for the month’s last day
    hour: 20, // 0–23, in the time zone below
    utcOffset: 1, // 1 = Lagos time (WAT)
  },
};

/** Links to the sections of the home page, shared by the header and footer. */
export const sectionLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Gift someone", href: "/#gift-someone" },
  { label: "Monthly draw", href: "/#monthly-draw" },
];
