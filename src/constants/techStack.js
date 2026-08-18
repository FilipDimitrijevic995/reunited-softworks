import { javascript, typescript, reactjs, git, docker } from "../assets";

// Primary stack: .NET/C# on the backend, React on the frontend, plus the
// broader toolset the team works with day to day. Items without a bundled
// brand icon render as a text badge in Tech.jsx (no icon asset available yet).
export const techStack = [
  { name: "C#", abbr: "C#" },
  { name: ".NET / .NET Core", abbr: ".NET" },
  { name: "React", icon: reactjs },
  { name: "Angular", abbr: "NG" },
  { name: "TypeScript", icon: typescript },
  { name: "JavaScript", icon: javascript },
  { name: "PostgreSQL", abbr: "PG" },
  { name: "Entity Framework", abbr: "EF" },
  { name: "Docker", icon: docker },
  { name: "Redis", abbr: "Redis" },
  { name: "SignalR", abbr: "SigR" },
  { name: "Git", icon: git },
];
