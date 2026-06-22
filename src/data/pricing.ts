export interface PricingTier {
  name: string;
  price: string;
  priceCents?: string;
  yearlyPrice?: string;
  yearlyPriceCents?: string;
  period: string;
  yearlyPeriod?: string;
  description: string;
  href: string;
  featured?: boolean;
  features: string[];
}

const pricing: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    description: "Try Conversell on your store, free forever.",
    href: "/wp.zip",
    features: [
      "50 conversations / month",
      "3 behavioral signals",
      "Conversell branding",
    ],
  },
  {
    name: "Starter",
    price: "$9",
    priceCents: ".99",
    yearlyPrice: "$99",
    yearlyPriceCents: ".99",
    yearlyPeriod: "/yr",
    period: "/mo",
    description: "For growing stores with steady traffic to convert.",
    href: "/wp.zip",
    features: [
      "500 conversations / month",
      "21 behavioral signals",
      "3 persuasion techniques",
      "Conversell branding",
      "7-day free trial",
    ],
  },
  {
    name: "Growth",
    price: "$39",
    priceCents: ".99",
    yearlyPrice: "$429",
    yearlyPriceCents: ".99",
    yearlyPeriod: "/yr",
    period: "/mo",
    description: "For scaling stores with advanced needs.",
    href: "/wp.zip",
    featured: true,
    features: [
      "2,000 conversations / month",
      "21 behavioral signals",
      "All 11 persuasion techniques",
      "White-label (no badge)",
    ],
  },
  {
    name: "Pro",
    price: "$69",
    priceCents: ".99",
    yearlyPrice: "$759",
    yearlyPriceCents: ".99",
    yearlyPeriod: "/yr",
    period: "/mo",
    description: "For high-volume stores and enterprises.",
    href: "/wp.zip",
    features: [
      "Unlimited conversations",
      "21 behavioral signals",
      "All 11 persuasion techniques",
      "White-label (no badge)",
      "Priority support",
    ],
  },
];

export default pricing;
