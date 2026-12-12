
export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: FAQItem[] = [
  {
    id: "coding",
    question: "Do I need coding experience?",
    answer:
      "Not at all. Velora is designed for everyone. Our visual form builder allows you to create and customize forms without writing a single line of code.",
  },
  {
    id: "customization",
    question: "Can I customize the appearance of my forms?",
    answer:
      "Yes. You can personalize your form fields, titles and brand colors directly in the interactive playground.",
  },
  {
    id: "templates",
    question: "Can I start with a ready-made template?",
    answer:
      "Absolutely. Explore our curated template collection, preview your favorite design and load it directly into the form builder.",
  },
  {
    id: "mobile",
    question: "Are Velora forms mobile-friendly?",
    answer:
      "Velora's form previews are designed to adapt to different screen sizes, from desktop computers to mobile devices.",
  },
  {
    id: "analytics",
    question: "Can I analyze and export form responses?",
    answer:
      "Our interactive analytics demo lets you explore response metrics, filter date ranges and export illustrative data as a CSV file.",
  },
  {
    id: "free",
    question: "Can I try Velora for free?",
    answer:
      "Yes. You can explore the interactive form builder and template collection without creating an account.",
  },
  {
    id: "storage",
    question: "Does the playground save my data?",
    answer:
      "The current playground is a demonstration. Your changes are stored temporarily in memory and are not sent to a database.",
  },
  {
    id: "publishing",
    question: "Can I publish my forms?",
    answer:
      "Form publishing is planned for the full Velora workspace. For now, you can build and test your forms in the interactive playground.",
  },
];
