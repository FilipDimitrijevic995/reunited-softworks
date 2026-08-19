import {
  LineChart,
  Workflow,
  HeartPulse,
  Building2,
  Gem,
  Package,
  CalendarCheck,
  Heart,
} from "lucide-react";

import {
  tradingPlatform,
  orderAutomation,
  erpIntegration,
  trainingPlatform,
  administration,
  metalTradingPlatform,
  hrPlatform,
  events,
} from "../assets";

// NDA-safe by design: industry + technologies + general purpose only —
// no client/employer names. Client engagements use `icon` as an
// illustrative visual; our own products can set `image` for a real
// screenshot instead, shown on the card and in the detail modal.
export const caseStudies = [
  {
    id: 1,
    category: "Fintech",
    industry: "Fintech / Trading",
    icon: LineChart,
    image: tradingPlatform,
    summary:
      "Built and scaled a multi-asset trading platform covering forex, stocks, and cryptocurrencies on an event-driven microservices / modular monolith architecture (.NET + React/TypeScript). Live prices are consumed from the Binance WebSocket API, cached in Redis, and streamed to clients in real time over SignalR. Order execution runs asynchronously through RabbitMQ-backed background workers for transactional reliability. The app is fully containerized with Docker, with CI/CD automated through GitHub Actions and deployment across Render, Vercel, CloudAMQP, and Upstash. Performance tuning cut processing time by roughly 50% under simulated high-volume load.",
    tags: [
      { name: ".NET" },
      { name: "React / TypeScript" },
      { name: "SignalR" },
      { name: "Redis" },
      { name: "RabbitMQ" },
      { name: "Docker" },
      { name: "GitHub Actions" },
    ],
  },
  {
    id: 2,
    category: "Enterprise",
    industry: "Enterprise / Order Automation & ERP Integration",
    icon: Package,
    image: orderAutomation,
    summary:
      "Modular monolith (Clean Architecture / DDD) automating B2B order processing — ingesting purchase orders and invoices via email/IMAP and webhook integrations, using OCR to extract data from incoming documents, then validating and mapping customers, addresses, and line items against ERP master data before submitting orders directly into clients' ERP systems. Built the .NET 6 backend API with EF Core, RabbitMQ, and Redis, plus a React/TypeScript frontend for document and order review, containerized with Docker and deployed to AWS with CI/CD through GitHub Actions.",
    tags: [
      { name: ".NET 6 / C#" },
      { name: "React / TypeScript" },
      { name: "SQL Server / PostgreSQL" },
      { name: "RabbitMQ" },
      { name: "Redis" },
      { name: "Docker" },
      { name: "AWS" },
    ],
  },
  {
    id: 3,
    category: "Enterprise",
    industry: "Enterprise / ERP Integration",
    icon: Workflow,
    image: erpIntegration,
    summary:
      "Designed a high-performance API gateway connecting large-scale ERP systems with external applications — request routing, multi-provider authentication, rate limiting, and full observability across services.",
    tags: [
      { name: ".NET Core 9" },
      { name: "Microservices" },
      { name: "OAuth2" },
      { name: "Distributed Tracing" },
    ],
  },
  {
    id: 4,
    category: "Health & Fitness",
    industry: "Health & Fitness / Training Platform",
    icon: HeartPulse,
    image: trainingPlatform,
    summary:
      "Built the backend infrastructure and architecture from the ground up for a training platform connecting fitness professionals with clients. Secured user and health data with IdentityServer4 and Microsoft Always Encrypted, integrated Stripe for payments, SignalR for real-time features, and Hangfire for background job processing, with SendGrid and Firebase Cloud Messaging handling email and push notifications. Deployed on Azure across multiple environments with SQL Server, delivered through Agile/Scrum, with hands-on involvement in business analysis and production support.",
    tags: [
      { name: ".NET" },
      { name: "IdentityServer4" },
      { name: "SQL Server" },
      { name: "Stripe" },
      { name: "SignalR" },
      { name: "Hangfire" },
      { name: "Azure" },
    ],
  },
  {
    id: 5,
    category: "Manufacturing",
    industry: "Manufacturing / Enterprise Administration",
    icon: Building2,
    image: administration,
    summary:
      "Web-based administration system for a manufacturing business, automating accounting, inventory, and invoicing on ASP.NET Core with an Angular 9 frontend and a SQL Server / EF Core data layer. Solved a major reporting-performance bottleneck on large accounting datasets by periodically snapshotting and transforming data into a secondary reporting database. Delivered by a local backend team, QA, a remote frontend team, and a project manager, deployed to Azure with Azure DevOps CI/CD and Azure AD B2C for authentication.",
    tags: [
      { name: "ASP.NET Core" },
      { name: "Angular 9" },
      { name: "SQL Server / EF Core" },
      { name: "Azure DevOps" },
      { name: "Azure AD B2C" },
    ],
  },
  {
    id: 6,
    category: "Fintech",
    industry: "Fintech / Precious Metals Trading",
    icon: Gem,
    image: metalTradingPlatform,
    summary:
      "Legacy online trading and custody platform enabling clients to buy, store, and trade physical precious metals — gold, silver, platinum, and palladium — with real-time pricing and liquidity. Contributed automated test coverage, scripts for refreshing environment seed data, and feature-level test automation to support ongoing development on the platform.",
    tags: [
      { name: "Test Automation" },
      { name: "Environment Seeding" },
      { name: "Regression Testing" },
    ],
  },
  {
    id: 7,
    category: "HR Tech",
    industry: "HR Tech / Workforce Management",
    icon: CalendarCheck,
    image: hrPlatform,
    summary:
      "Built an HR management platform for submitting and tracking vacation and other leave requests, with approval workflows for HR staff and team leads and centralized record-keeping. Implemented Clean Architecture with CQRS and SOLID principles on .NET 8, using MediatR, AutoMapper, and Fluent Validation. Delivered both a Blazor front end and a Swagger-documented API secured with ASP.NET Core Identity and JWT, backed by a unit test suite built with Moq and Shouldly.",
    tags: [
      { name: ".NET 8" },
      { name: "Blazor" },
      { name: "CQRS / MediatR" },
      { name: "Identity / JWT" },
      { name: "Swagger" },
      { name: "Moq / Shouldly" },
    ],
  },
  {
    id: 8,
    category: "Social",
    industry: "Social / Dating & Events Platform",
    icon: Heart,
    image: events,
    summary:
      "Built a social networking app with real-time chat, user following, and discovery of upcoming electronic music parties and festivals, using .NET 8 for the Web API and React with TypeScript for the front end. Implemented Clean Architecture with CQRS and the mediator pattern, with ASP.NET Core Identity for auth and AutoMapper for object mapping. The React client uses MobX for state management, React Router for navigation, and React Hook Form with Zod for validated forms, with a Semantic UI interface, photo uploads, and paging/sorting/filtering across profiles. Real-time chat runs over SignalR.",
    tags: [
      { name: ".NET 8" },
      { name: "React / TypeScript" },
      { name: "SignalR" },
      { name: "CQRS / MediatR" },
      { name: "MobX" },
      { name: "Identity" },
    ],
  },
];
