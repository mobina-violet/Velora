
export type NavigationItem = {
  label: string;
  href: string;
  description?: string;
};

export const productNavigation: NavigationItem[] = [
  {
    label: "Form Builder",
    href: "/#builder",
    description: "Build beautiful forms without code.",
  },
  {
    label: "Features",
    href: "/#features",
    description: "Explore everything Velora offers.",
  },
  {
    label: "Analytics",
    href: "/#analytics",
    description: "Turn responses into meaningful insights.",
  },
];

export const navigation: NavigationItem[] = [
  {
    label: "Templates",
    href: "/#templates",
  },
  {
    label: "Pricing",
    href: "/#pricing",
  },
  {
    label: "Resources",
    href: "/#faq",
  },
];
