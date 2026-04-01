export type Project = {
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  tags?: string[];
};

export const projects: Project[] = [
  {
    title: "Prompt Studio",
    caption: "Iterative prompt chains for multimodal experiments.",
    image: "/images/calm-ui-design.jpg",
    imageAlt: "Project visual for Prompt Studio",
    tags: ["LLM", "Workflow"],
  },
  {
    title: "Vibe Canvas",
    caption: "Rapid UI composition with AI-assisted layout passes.",
    image: "/images/calm-ui-devices.jpg",
    imageAlt: "Project visual for Vibe Canvas",
    tags: ["UI", "Gen AI"],
  },
  {
    title: "Spec-to-Code",
    caption: "From product notes to scaffolded repos in one session.",
    image: "/images/calm-product-design.jpg",
    imageAlt: "Project visual for Spec-to-Code",
    tags: ["Automation"],
  },
  {
    title: "Model Lab",
    caption: "Side-by-side evals for small models and tool use.",
    image: "/images/calm-asian-working.jpg",
    imageAlt: "Project visual for Model Lab",
    tags: ["Eval", "Tools"],
  },
];
