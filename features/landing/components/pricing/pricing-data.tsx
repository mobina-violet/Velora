
export type BillingCycle = "monthly" | "yearly";

export type PricingPlan = {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  highlighted: boolean;
  cta: string;
};

export const plans: PricingPlan[] = [
  {
    id: "essential",
    name: "Essential",
    description: "For beautiful new beginnings.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    highlighted: false,
    cta: "Get started",
    features: [
      "3 active forms",
      "100 monthly responses",
      "Basic templates",
      "Drag & drop builder",
      "Live form preview",
      "Basic customization",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    description: "For ideas that deserve more.",
    monthlyPrice: 15,
    yearlyPrice: 12,
    highlighted: true,
    cta: "Choose Studio",
    features: [
      "Unlimited active forms",
      "5,000 monthly responses",
      "All premium templates",
      "Advanced customization",
      "Conditional logic",
      "Advanced analytics",
      "CSV export",
    ],
  },
  {
    id: "team",
    name: "Team",
    description: "For extraordinary things together.",
    monthlyPrice: 30,
    yearlyPrice: 24,
    highlighted: false,
    cta: "Choose Team",
    features: [
      "Everything in Studio",
      "20,000 monthly responses",
      "Team workspace",
      "Shared templates",
      "Team permissions",
      "Custom branding",
      "Priority support",
    ],
  },
];

export type ComparisonRow = {
  label: string;
  essential: string | boolean;
  studio: string | boolean;
  team: string | boolean;
};

export const comparison: ComparisonRow[] = [
  {
    label: "Active forms",
    essential: "3",
    studio: "Unlimited",
    team: "Unlimited",
  },
  {
    label: "Monthly responses",
    essential: "100",
    studio: "5,000",
    team: "20,000",
  },
  {
    label: "Drag & drop builder",
    essential: true,
    studio: true,
    team: true,
  },
  {
    label: "Premium templates",
    essential: false,
    studio: true,
    team: true,
  },
  {
    label: "Conditional logic",
    essential: false,
    studio: true,
    team: true,
  },
  {
    label: "Advanced analytics",
    essential: false,
    studio: true,
    team: true,
  },
  {
    label: "CSV export",
    essential: false,
    studio: true,
    team: true,
  },
  {
    label: "Team collaboration",
    essential: false,
    studio: false,
    team: true,
  },
  {
    label: "Priority support",
    essential: false,
    studio: false,
    team: true,
  },
];

export function getPlanPrice(
  plan: PricingPlan,
  billing: BillingCycle
) {
  return billing === "yearly"
    ? plan.yearlyPrice
    : plan.monthlyPrice;
}

const currencyFormatter = new Intl.NumberFormat(
  "en-US",
  {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }
);

export function formatPrice(price: number) {
  return currencyFormatter.format(price);
}
