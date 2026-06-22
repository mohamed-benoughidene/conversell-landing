const copy = {
  seo: {
    keywords: "WooCommerce chatbot, AI shopping assistant, abandoned cart recovery, e-commerce conversion, WordPress AI plugin, live chat, chatbot, AI sales agent",
  },
  hero: {
    h1Lead: "Turn visitors into customers, ",
    h1Accent: "on autopilot.",
    subhead:
      "Conversell watches 21 behavioral signals on your WooCommerce store and engages shoppers with buying intent. 24/7, no extra team needed.",
    ctaPrimary: "Install on WordPress.org",
    ctaSecondary: "See how it works",
    stats: [
      { icon: 'activity', label: '21 signals' },
      { icon: 'shield-check', label: '8 exclusions' },
      { icon: 'dollar-sign', label: 'Closed-loop attribution' },
    ],
  },
  why: {
    eyebrow: "WHY CONVERSELL",
    h2: "Stop losing sales to silence",
    subhead:
      "Every day, shoppers leave your store without a word. Most browse silently. Product pages don't answer questions. Live chat needs a human. Conversell fills the gap, automatically.",
    stats: [
      {
        icon: "shopping-cart",
        value: "70%",
        label: "of carts abandoned",
        description:
          "7 in 10 shoppers leave without buying. That is 70% of your traffic gone before they even ask a question.",
      },
      {
        icon: "dollar-sign",
        value: "$260B",
        label: "lost to silence yearly",
        description:
          "$260 billion in orders abandoned every year. The money is sitting there. You just need to answer the right question at the right moment.",
      },
      {
        icon: "activity",
        value: "21",
        label: "behavioral signals",
        description:
          "Cart hesitation, exit intent, scroll confusion. Conversell reads 21 behavioral signals and reaches out before the shopper leaves.",
      },
    ],
    without: [
      "Chatbots wait for customers to ask, most never do",
      "Per-conversation AI pricing penalizes every reply",
      "Support tools retrofitted for sales, wrong tool for the job",
      "Basic time-on-site triggers miss nuanced buying intent",
    ],
    with: [
      { text: "Proactive AI spots a hesitating shopper and starts talking", badge: "reaches out first" },
      { text: "One flat price, unlimited conversations", badge: "no surprise bills" },
      {
        text: "Built for e-commerce sales, not retrofitted support",
        badge: "sales native",
      },
      { text: "21 behavioral signals score intent in real time", badge: "21 signals" },
    ],
  },
  agents: {
    eyebrow: "PRODUCT",
    h2: "How Conversell actually works",
    subhead:
      "21 behavioral signals score intent in real time. 11 persuasion techniques adapt to each shopper.",
  },
  platform: {
    eyebrow: "PLATFORM",
    h2: "Built for your WooCommerce store",
    subhead:
      "Drop Conversell into your store and let it work across your existing stack.",
    cards: [
      {
        title: "Trained on your catalog",
        description:
          "Conversell learns from your products, FAQs, policies, and brand voice to answer like your best salesperson.",
      },
      {
        title: "Reads visitor behavior",
        description:
          "Combines cart contents, browse history, and 21 behavioral signals to personalize every reply.",
      },
      {
        title: "Plays with your stack",
        description:
          "Native integrations with WooCommerce, plus webhooks for CRM and email tools.",
      },
    ],
  },
  install: {
    eyebrow: "INSTALL",
    h2: "Get live in under",
    h2Accent: "5 minutes",
    subhead:
      "No developer. No API keys. No configuration file. It is a WordPress plugin.",
    steps: [
      {
        icon: "Upload",
        title: "Install",
        description:
          "Upload the plugin and set your permalinks to 'Post name' in one minute.",
        pill: "Available now",
      },
      {
        icon: "Mail",
        title: "Connect",
        description:
          "Enter your email in Conversell settings, click the magic link we send you.",
      },
      {
        icon: "Check",
        title: "Go Live",
        description:
          "The widget appears on your storefront. Products sync automatically.",
      },
    ],
  },
  pricing: {
    eyebrow: "PRICING",
    h2: "Simple, transparent pricing",
    subhead:
      "All 4 tiers work today. Install the plugin and subscribe to your tier from the WordPress dashboard.",
  },
  cta: {
    h2: "Ready to turn browsers into buyers?",
    subhead:
      "All 4 tiers work today. Subscribe from your dashboard after installing on WordPress.org.",
    ctaPrimary: "Download the plugin",
    notifyPlaceholder: "you@example.com",
    notifyButton: "Stay in the loop",
  },
  footer: {
    sitemap: [
      { label: "Product", href: "#product" },
      { label: "Why Conversell?", href: "#why" },
      { label: "Install", href: "#install" },
      { label: "Platform", href: "#platform" },
      { label: "Pricing", href: "#pricing" },
      { label: "Terms of Service", href: "#/terms" },
      { label: "Privacy Policy", href: "#/privacy" },
    ],
    contact: [
      { label: "support@notifications.conversell.tech", href: "mailto:support@notifications.conversell.tech" },
    ],
    copyright: "Copyright 2026 Conversell. All rights reserved.",
  },
} as const;

export default copy;
