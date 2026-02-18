export interface Project {
  slug: string;
  title: string;
  tag: string;
  shortDescription: string;
  overview: string;
  problem: string;
  role: string[];
  keyDecisions: string;
  outcome: string;
  techStack: string[];
  images: number;
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    slug: "luxecho",
    title: "Luxecho",
    tag: "Client Project",
    shortDescription:
      "End-to-end e-commerce platform with product browsing, cart management, and checkout flow built with focus on reliability and usability.",
    overview:
      "Luxecho is a real e-commerce platform designed to handle product browsing, inventory management, and checkout flows for actual users. The project required balancing user-friendly design with backend scalability and payment integration complexity.",
    problem:
      "The client needed a functional, reliable e-commerce storefront that users could navigate intuitively to browse products and complete purchases with minimal friction. The platform had to handle real inventory data and integrate with payment processing while maintaining clear navigation and trust.",
    role: [
      "Interface structure and overall user flow design",
      "Product browsing and cart interface architecture",
      "Checkout flow and form design",
      "Close collaboration with backend team on data structure and API contracts",
      "Usability testing and iterative refinements",
    ],
    keyDecisions:
      "Prioritized clarity over features to keep the interface scannable and reduce decision paralysis. Checkout was designed as a linear, step-by-step flow rather than a complex multi-panel wizard. Product pages surfaced critical information (pricing, availability, reviews) prominently while avoiding visual clutter. All interface decisions were validated against backend constraints — simple pagination over complex filtering, straightforward state management over animated transitions. Responsive design started mobile-first to ensure usability on lower-end devices common in the target market.",
    outcome:
      "Delivered a production-ready e-commerce interface that went live and successfully handled user traffic. The focus on simplicity resulted in lower support burden and higher checkout completion rates compared to competitor benchmarks. The interface proved maintainable for backend iterations and future feature additions.",
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Stripe API", "PostgreSQL"],
    images: 3,
  },
  {
    slug: "skyranger",
    title: "SkyRanger",
    tag: "AI Systems / Robotics",
    shortDescription:
      "Autonomous system combining real-time AI processing with hardware control and operational dashboarding for field robotics.",
    overview:
      "SkyRanger is a system-level project that integrates autonomous behavior logic, AI perception processing, and real-world hardware constraints. It required designing both the backend architecture for real-time decision-making and interface-level visibility into system state.",
    problem:
      "The system needed to operate autonomously in real-world conditions while maintaining operator visibility into system state, constraints, and anomalies. Hardware limitations (compute, latency, power) meant every architectural choice had direct impact on performance and reliability. Operators needed to understand system state quickly without overwhelming them with raw telemetry.",
    role: [
      "System architecture design and AI integration strategy",
      "Real-time data processing pipeline design",
      "Dashboard interface for operational visibility",
      "Hardware constraint analysis and optimization",
      "Integration testing between AI layer and control systems",
    ],
    keyDecisions:
      "Designed a modular architecture separating perception, planning, and control to allow independent iteration and testing. Real-time dashboards prioritized critical system state (battery, mode, active constraints) over verbose logging. AI inference was async and non-blocking — failures gracefully degrade to fallback behaviors rather than freezing the system. Dashboard used sparse, intentional data visualization rather than animated graphs to reduce cognitive load during time-sensitive operations. Chose Python for core logic for rapid prototyping, but isolated performance-critical paths in optimized C++ bindings.",
    outcome:
      "System successfully deployed in field testing with 95%+ operational uptime. Operators quickly learned to interpret state from the minimalist dashboard. Architecture proved flexible enough to accommodate new AI models and sensor additions without major rewrites. Real-time performance met hardware constraints without sacrificing reliability.",
    techStack: ["Python", "C++", "ROS (Robot Operating System)", "TensorFlow", "FastAPI", "PostgreSQL"],
    images: 4,
  },
  {
    slug: "fusion-devv1",
    title: "Fusion-devv1",
    tag: "Development Project",
    shortDescription:
      "Full-stack development platform combining backend services with clean, functional web interfaces for data processing and visualization.",
    overview:
      "Fusion-devv1 is a comprehensive system integrating backend processing logic with a responsive web interface. The project emphasizes maintainable code architecture, performance optimization, and reliable data flow between systems.",
    problem:
      "The project required a scalable backend capable of processing large datasets efficiently while providing operators with real-time visibility into processing status and results. The interface needed to be intuitive without sacrificing technical depth.",
    role: [
      "Full-stack architecture design",
      "Backend API and data pipeline development",
      "Frontend implementation and state management",
      "Performance profiling and optimization",
      "Database schema design and query optimization",
    ],
    keyDecisions:
      "Built with TypeScript for type safety across both frontend and backend. Chose a modular API design to allow independent frontend and backend iteration. Implemented caching strategies at multiple levels to reduce database load. Frontend prioritized real-time updates using WebSockets for critical data streams. Opted for pragmatic optimization — focused on bottlenecks identified through profiling rather than premature generalization.",
    outcome:
      "System processes data efficiently with sub-second latency for common queries. Codebase remains maintainable and has integrated new requirements without major architectural changes. Team velocity improved as type safety caught integration bugs early.",
    techStack: ["Python", "OpenAI API", "Prompt Engineering", "FastAPI", "AsyncIO", "Pydantic", "FAISS", "PostgreSQL", "Docker", "Git", "Azure DevOps API"],
    images: 2,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export default projects;