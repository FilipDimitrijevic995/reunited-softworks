import { pm1 } from "../assets";

// TODO: fill in real PM names/bios/LinkedIn URLs, and the real combined
// years of experience. Per NDA, individual developers are never listed here —
// only the aggregated `engineering` block below represents them.
export const team = {
  pms: [
    {
      id: 1,
      name: "Filip Maksimovic",
      role: "Project Manager",
      bio: "[PM_1_BIO — 2-3 sentences on background and what they lead on the team.]",
      photo: pm1,
      linkedinUrl: "[PM_1_LINKEDIN_URL]",
    },
    {
      id: 2,
      name: "Andrea Zlatanovic",
      role: "Project Manager",
      bio: "[PM_2_BIO — 2-3 sentences on background and what they lead on the team.]",
      photo: null,
      linkedinUrl: "[PM_2_LINKEDIN_URL]",
    },
  ],
  engineering: {
    headcount: 3,
    combinedYearsExperience: "[X]+",
    competencies: ["Frontend", "Backend", "Cloud & DevOps"],
    blurb:
      "Our engineering team brings [X]+ years of combined experience from senior roles at established technology companies, spanning full-stack product development, backend systems, and cloud infrastructure.",
  },
};
