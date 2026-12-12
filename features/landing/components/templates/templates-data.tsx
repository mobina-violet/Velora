
import type { FieldType } from "../builder/builder-model";

export type TemplateCategory =
  | "Business"
  | "Events"
  | "Surveys"
  | "Marketing";

export type TemplateField = {
  type: FieldType;
  label: string;
  required: boolean;
};

export type FormTemplate = {
  id: string;
  title: string;
  description: string;
  category: TemplateCategory;
  image?: string;
  color: string;
  fields: TemplateField[];
};

export const categories = [
  "All",
  "Business",
  "Events",
  "Surveys",
  "Marketing",
] as const;

export type Category = (typeof categories)[number];

export const templates: FormTemplate[] = [
  {
    id: "contact",
    title: "Contact Form",
    description:
      "A beautiful way to start meaningful conversations.",
    category: "Business",
    image: "/images/templates/contact.webp",
    color: "#80263C",
    fields: [
      { type: "text", label: "Full name", required: true },
      { type: "email", label: "Email address", required: true },
      { type: "textarea", label: "Your message", required: true },
    ],
  },
  {
    id: "event",
    title: "Event Registration",
    description:
      "Make every event memorable from the first interaction.",
    category: "Events",
    image: "/images/templates/event-registration.webp",
    color: "#451324",
    fields: [
      { type: "text", label: "Full name", required: true },
      { type: "email", label: "Email address", required: true },
      { type: "number", label: "Number of guests", required: true },
    ],
  },
  {
    id: "feedback",
    title: "Customer Feedback",
    description:
      "Discover what matters most to your customers.",
    category: "Surveys",
    image: "/images/templates/feedback.webp",
    color: "#A83E5A",
    fields: [
      { type: "text", label: "Your name", required: false },
      { type: "number", label: "Satisfaction score", required: true },
      { type: "textarea", label: "Your feedback", required: true },
    ],
  },
  {
    id: "newsletter",
    title: "Newsletter Signup",
    description:
      "Build a community that loves hearing from you.",
    category: "Marketing",
    color: "#451324",
    fields: [
      { type: "text", label: "First name", required: true },
      { type: "email", label: "Email address", required: true },
      { type: "checkbox", label: "Subscribe to updates", required: true },
    ],
  },
  {
    id: "client",
    title: "Client Intake",
    description:
      "Make an extraordinary first impression.",
    category: "Business",
    color: "#80263C",
    fields: [
      { type: "text", label: "Company name", required: true },
      { type: "email", label: "Work email", required: true },
      { type: "textarea", label: "Project details", required: true },
    ],
  },
  {
    id: "survey",
    title: "Quick Survey",
    description:
      "Ask better questions and discover new possibilities.",
    category: "Surveys",
    color: "#A83E5A",
    fields: [
      { type: "text", label: "Your name", required: false },
      { type: "number", label: "Your score", required: true },
      { type: "textarea", label: "Additional comments", required: false },
    ],
  },
];

