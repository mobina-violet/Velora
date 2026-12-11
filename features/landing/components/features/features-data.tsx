
import {
  MousePointer2,
  GitBranch,
  ChartNoAxesColumn,
  Palette,
  LayoutTemplate,
  Send,
  type LucideIcon,
} from "lucide-react";

export type FeatureKind =
  | "builder"
  | "logic"
  | "analytics"
  | "themes"
  | "templates"
  | "publishing";

export type Feature = {
  id: FeatureKind;
  title: string;
  description: string;
  icon: LucideIcon;
  theme: "light" | "blush" | "wine";
  wide?: boolean;
};

export const features: Feature[] = [
  {
    id: "builder",
    title: "Drag. Drop. Create.",
    description:
      "Build beautiful forms with an intuitive visual editor. No code, no limits.",
    icon: MousePointer2,
    theme: "wine",
    wide: true,
  },
  {
    id: "logic",
    title: "Smart logic.",
    description:
      "Create personalized journeys based on every answer.",
    icon: GitBranch,
    theme: "blush",
  },
  {
    id: "analytics",
    title: "Meaningful insights.",
    description:
      "Turn responses into clear and actionable insights.",
    icon: ChartNoAxesColumn,
    theme: "light",
  },
  {
    id: "themes",
    title: "Make it yours.",
    description:
      "Customize colors, typography and every little detail.",
    icon: Palette,
    theme: "blush",
  },
  {
    id: "templates",
    title: "Curated templates.",
    description:
      "Start with thoughtfully designed, customizable forms.",
    icon: LayoutTemplate,
    theme: "light",
  },
  {
    id: "publishing",
    title: "Ready for the world.",
    description:
      "Publish your forms and share them with anyone, anywhere.",
    icon: Send,
    theme: "wine",
    wide: true,
  },
];
