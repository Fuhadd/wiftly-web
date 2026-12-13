/**
 * Site settings — change these to update the whole website.
 */
export const site = {
  name: "Wiftly",
  company: "Wiftly",
  description:
    "Make a wishlist, share it with friends, and get gifts you’ll love. No more guessing.",
  tagline: "Make a wishlist, share it with friends, and get gifts you’ll love.",
  /** Where people reach you about privacy, accounts and support. CHANGE ME to a real inbox. */
  supportEmail: "support@wiftly.app",
  /** Shown as "last updated" on the privacy policy and terms. */
  legalUpdated: "31 October 2026",

  links: {
    download: "/#get-the-app", // the store buttons at the bottom of the homepage
    about: "#",
    contact: "/support",
    careers: "#",
    terms: "/terms",
    privacy: "/privacy",
    drawRules: "/draw-rules",
    support: "/support",
  },

  /** The mobile app. Shared wishlist links (/w/…) open it when it's installed. */
  app: {
    appStore: "#", // e.g. "https://apps.apple.com/app/id1234567890"
    googlePlay: "https://play.google.com/store/apps/details?id=app.wiftly",
    androidPackage: "app.wiftly", // the app's applicationId
    iosAppId: "TEAMID.app.wiftly", // CHANGE ME: replace TEAMID with your Apple Team ID
    scheme: "wiftly", // wiftly://app/w/<token> opens the app directly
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

/** False until the iOS app is approved: App Store buttons then say "Coming soon". */
export const appStoreLive = site.app.appStore !== "#";
