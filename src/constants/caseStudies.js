import { LineChart, Workflow } from "lucide-react";

// NDA-safe by design: industry + technologies + general purpose only —
// no client/employer names, no real screenshots. `icon` doubles as the
// illustrative visual shown on the card and in the detail modal.
export const caseStudies = [
  {
    id: 1,
    category: "Fintech",
    industry: "Fintech / Trading",
    icon: LineChart,
    summary:
      "Built and scaled a multi-asset trading platform covering forex, stocks, and cryptocurrencies on a microservices architecture, including real-time trade execution and authentication. Performance tuning cut processing time by roughly 50% under simulated high-volume load.",
    tags: [
      { name: "Angular" },
      { name: ".NET Core" },
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "SignalR" },
    ],
  },
  {
    id: 2,
    category: "Enterprise",
    industry: "Enterprise / ERP Integration",
    icon: Workflow,
    summary:
      "Designed a high-performance API gateway connecting large-scale ERP systems with external applications — request routing, multi-provider authentication, rate limiting, and full observability across services.",
    tags: [
      { name: ".NET Core 9" },
      { name: "Microservices" },
      { name: "OAuth2" },
      { name: "Distributed Tracing" },
    ],
  },
];
