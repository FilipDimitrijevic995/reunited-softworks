import { Search, PenTool, Code2, Rocket } from "lucide-react";

export const process = [
  {
    step: "01",
    title: "Discovery",
    icon: Search,
    iconBg: "#131826",
    points: [
      "Understand the problem, constraints, and success criteria before writing a line of code.",
      "Define scope, timeline, and technical approach together with your team.",
    ],
  },
  {
    step: "02",
    title: "Design & Architecture",
    icon: PenTool,
    iconBg: "#0F1420",
    points: [
      "Design the system architecture and data model to support the product's actual scale.",
      "Surface trade-offs early so decisions are made deliberately, not by default.",
    ],
  },
  {
    step: "03",
    title: "Build & Iterate",
    icon: Code2,
    iconBg: "#131826",
    points: [
      "Ship in focused increments with regular check-ins, not a single opaque handoff.",
      "Code review, testing, and CI baked into the workflow from day one.",
    ],
  },
  {
    step: "04",
    title: "Deliver & Support",
    icon: Rocket,
    iconBg: "#0F1420",
    points: [
      "Deploy with a clear rollout and monitoring plan.",
      "Stay available post-launch for fixes, iteration, and scaling support.",
    ],
  },
];
