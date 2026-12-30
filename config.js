/**
 * Syntraxel — Central Site & Monetization Configuration
 * ------------------------------------------------------
 * Edit the values below once, and every page on the site will update automatically.
 */
window.SITE_CONFIG = {
  // Brand & Site Info
  siteName: "Syntraxel",
  tagline: "Free, Privacy-First Developer Toolkit",
  siteUrl: "https://example.com", // Replace with your deployed domain (e.g. https://syntraxel.com)
  contactEmail: "hello@example.com", // Replace with your email
  githubUrl: "https://github.com/your-username/syntraxel", // Optional: your repo URL

  // Buy Me a Coffee (or Ko-fi)
  // Sign up free at https://buymeacoffee.com and put your username below.
  supportPlatform: "buymeacoffee", // "buymeacoffee" or "kofi"
  buyMeACoffeeUsername: "yourname", // e.g. "alexdev" -> links to https://buymeacoffee.com/alexdev
  kofiUsername: "yourname", // used if supportPlatform === "kofi"
  supportLabel: "Buy me a coffee",

  // Google AdSense
  // Leave adsensePublisherId empty ("") until Google approves your site.
  // Once approved, paste your Publisher ID (e.g. "ca-pub-1234567890123456") and slot IDs below.
  adsensePublisherId: "",
  adSlots: {
    topBanner: "",      // Horizontal display ad slot ID
    inContent: "",      // In-article / responsive ad slot ID
    footerBanner: ""    // Footer display ad slot ID
  },
  // Set to true while designing/testing to see where ads will appear; set false in production before approval.
  showAdPlaceholders: false
};
