export interface Hackathon {
  slug: string;
  name: string;
  organization: string;
  description: string;
  yearOrDate: string;
  overview: string;
  challenge: string;
  myRole: string[];
  keyTechnologies: string[];
  outcome: string;
  learnings: string;
  badge?: string;
}

export const hackathons: Hackathon[] = [
  {
    slug: "ridehack-jiit",
    name: "RideHack",
    organization: "JIIT NOIDA",
    description: "A hackathon project focused on addressing challenges in ride coordination and mobility through a technology-driven solution.",
    yearOrDate: "2024",
    overview:
      "RideHack was a hackathon project focused on addressing challenges in ride coordination and mobility through a technology-driven solution. The project explored how software systems could improve ride discovery, coordination, and efficiency under real-world constraints, within a limited development timeframe.",
    challenge:
      "The core challenge was to design and build a functional system that could handle ride coordination, discovery, and matching efficiently. We had limited development time to translate the problem statement into a working prototype while ensuring core functionality was solid and practical.",
    myRole: [
      "Translating the problem statement into a clear technical solution",
      "Designing the core system flow and logic",
      "Implementing key features under time constraints",
      "Collaborating with teammates to integrate different components",
    ],
    keyTechnologies: ["Python", "Node.js", "WebSockets", "React"],
    outcome:
      "Built a functional prototype that successfully addressed the ride coordination challenges. The solution demonstrated practical problem-solving and effective collaboration under pressure.",
    learnings:
      "Rapid decision-making under pressure, prioritizing core functionality over polish, and building practical prototypes with limited time and resources. This project reflects my ability to quickly understand a problem, design a workable solution, and execute within a fast-paced environment.",
    badge: "TOP 50",
  },
  {
    slug: "sih-smart-india",
    name: "SIH",
    organization: "Smart India Hackathon",
    description: "National-level hackathon addressing real-world problems for government and industry.",
    yearOrDate: "2024",
    overview:
      "Smart India Hackathon is a national-level innovation platform where student teams solve real-world problems provided by government ministries and industry bodies.",
    challenge:
      "Tasked with solving a specific government problem statement that required deep technical understanding, user research, and practical implementation.",
    myRole: [
      "Problem analysis and solution architecture",
      "Core system development",
      "Performance optimization",
      "Presentation and documentation",
    ],
    keyTechnologies: ["Python", "Machine Learning", "FastAPI", "PostgreSQL", "Docker"],
    outcome:
      "Delivered a comprehensive solution that met government requirements and demonstrated production-ready quality. Gained experience working on real-world constraints and stakeholder management.",
    learnings:
      "Understood the importance of constraints in driving design, learned to work with Government standards and compliance requirements, and experienced building solutions for real users.",
  },
];

export function getHackathonBySlug(slug: string): Hackathon | undefined {
  return hackathons.find((h) => h.slug === slug);
}

export default hackathons;
