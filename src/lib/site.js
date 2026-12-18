export const site = {
  name: "WinScroll",
  version: "1.1.1",
  url: "https://winscroll.vercel.app",
  description:
    "Smooth, buttery scrolling for your Windows mouse wheel. No more laggy, stop-start jumps — every notch becomes a weighted glide that eases to a soft landing, in every app. 14-day free trial, one-time license.",
  // Point this at the hosted installer or the latest GitHub release.
  download: "https://github.com/imranznlm/MacSmoothScroll/releases/latest",
  // Repository used for footer links and release notes.
  repo: "https://github.com/imranznlm/MacSmoothScroll",
  // Paste the Lemon Squeezy checkout URL here when the product is live.
  // While this is null, pricing CTAs fall back to the free trial download.
  checkout: null,
  pricing: {
    trialDays: 14,
    refundDays: 30,
    maxPcs: 3,
    symbol: "$",
    price: "7",
    currency: "USD",
  },
};

export const navLinks = [
  { label: "How it works", href: "#how" },
  { label: "Feel it", href: "#feel" },
  { label: "Who it’s for", href: "#for" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Install", href: "#install" },
];

export const faqs = [
  {
    q: "How does the trial work?",
    a: "Download the app and the trial starts. Every feature is unlocked for 14 days, with no account and no card. Your settings stay put when you add a license.",
  },
  {
    q: "How much does it cost?",
    a: "$7, one payment, yours for life. That covers up to 3 Windows PCs, all 1.x updates and a 30-day refund. No subscriptions, no add-ons.",
  },
  {
    q: "Can I use it on more than one PC?",
    a: "Yes. One license covers up to 3 Windows PCs that you own.",
  },
  {
    q: "Does it work with free-spinning wheels and trackpads?",
    a: "Yes. A free-spinning wheel gets the most out of it, but precision touchpads and ordinary notched wheels work too. Ctrl+wheel and Alt+wheel pass straight through.",
  },
  {
    q: "Windows showed a SmartScreen warning. Is that normal?",
    a: "Yes, for now. The current build is unsigned, so SmartScreen may flag it on first launch. Choose More info → Run anyway. Once is enough. The source is on GitHub if you would like to read it first.",
  },
  {
    q: "Will it slow down my PC?",
    a: "No. WinScroll is one small .exe that lives in the tray and only does work while a glide is settling. It sits quietly between your mouse and Windows, and you can quit it from the tray at any time.",
  },
  {
    q: "Are updates and refunds included?",
    a: "All 1.x updates are included. If it is not right for you, ask for a refund within 30 days.",
  },
  {
    q: "Will it be on the Microsoft Store?",
    a: "That is planned after the direct release. The Store version will use Microsoft billing, and direct licenses keep working.",
  },
];
