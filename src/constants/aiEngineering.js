import { Zap, PiggyBank, BrainCircuit, Users2 } from "lucide-react";

export const aiEngineering = {
  eyebrow: "How we build",
  heading: "AI-Powered Engineering.",
  tagline: "Years of experience. Months of delivery.",
  intro:
    "AI has fundamentally changed how software is built — but AI alone doesn't build great software. Experienced engineers who know how to use AI do. We combine years of experience building complex systems with AI-augmented engineering to dramatically increase delivery speed without compromising quality.",
  description:
    "We use AI throughout the engineering process — from architecture and research to implementation, testing, debugging, and deployment — while keeping critical decisions, quality, and accountability in the hands of experienced developers.",
  benefits: [
    {
      title: "Faster delivery",
      description:
        "Projects that once took years can, in the right circumstances, ship in months.",
      icon: Zap,
    },
    {
      title: "Lower cost",
      description:
        "No unnecessary management layers or corporate overhead — just smaller, highly experienced teams doing more.",
      icon: PiggyBank,
    },
    {
      title: "Better engineering",
      description:
        "AI makes experienced engineers faster. It doesn't replace judgment — architecture, security, and scalability decisions stay human.",
      icon: BrainCircuit,
    },
    {
      title: "More output, fewer people",
      description:
        "We scale by multiplying the productivity of the engineers we have, not by continuously adding headcount.",
      icon: Users2,
    },
  ],
  pipeline: ["Research", "Architecture", "Build", "Test", "Review", "Deploy"],
  pipelineNote:
    "AI accelerates every stage where it adds value — experienced engineers remain responsible for the decisions that matter.",
  closing: "Enterprise-level engineering. Startup speed. AI-powered execution.",
};
