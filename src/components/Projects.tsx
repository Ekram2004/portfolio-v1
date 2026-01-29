import ProjectCard from "./ProjectCard";

export default function Projects() {
  const myProjects = [
    {
      title: "VerifyPay: Fintech Verification Engine",
      description:
        "A secure verification layer designed to eliminate payment fraud in the Ethiopian merchant ecosystem. This system replaces manual USSD entry with dynamic, deep-linked payment strings.",
      tags: ["Node.js", "Express", "MongoDB Atlas", "React"],
      features: [
        "Deep-linked USSD string generation (Telebirr/CBE)",
        "Custom URL encoding for mobile dialer compatibility",
        "SPA routing optimization for production environments",
      ],
      githubUrl: "https://github.com/Ekram2004/payment-verify-backend",
      liveUrl: "https://payment-verify-frontend.vercel.app/", // Replace with your actual frontend link
    },
    {
      title: "DevShowcase: Hybrid REST/GraphQL Engine",
      description:
        "A professional developer platform featuring a dual-layer API. It combines the reliability of REST for auth and admin tasks with the flexibility of GraphQL for complex, nested profile data fetching.",
      tags: ["Node.js", "GraphQL/Apollo", "PostgreSQL", "JWT"],
      features: [
        "Advanced Auth: JWT Access & Refresh Token rotation logic",
        "Hybrid Architecture: Apollo Server + Express middleware integration",
        "Complex Relational Schema: Handled via raw SQL and triggers in PostgreSQL",
        "Granular Security: Role-Based (RBAC) and Ownership-Based authorization layers",
      ],
      githubUrl: "https://github.com/Ekram2004/dev-showcase-api",
    },
    {
      title: "SwiftLink: High-Performance Analytics Engine",
      description:
        "An enterprise-grade URL shortener designed for sub-2ms redirection latency. Built using Hexagonal Architecture to separate core business logic from infrastructure concerns.",
      tags: ["TypeScript", "Fastify", "Redis", "Docker"],
      features: [
        "Deterministic Base62 encoding (56.8B unique collision-free URLs)",
        "Cache-Aside pattern with Redis for high-concurrency redirects",
        "B-Tree Indexing & Query Optimization for O(1) lookups",
        "Asynchronous analytics processing to prevent I/O blocking",
      ],
      githubUrl: "https://github.com/Ekram2004/Swiftlink-backend",
    },
  ];

  return (
    <section id="projects" className="px-6 max-w-5xl mx-auto py-24">
      <div className="flex flex-col gap-4 mb-12">
        <h2 className="text-3xl font-bold text-white tracking-tight">
          ./Featured_Projects
        </h2>
        <div className="h-1 w-20 bg-emerald-500" />
      </div>

      <div className="flex flex-col gap-10">
        {myProjects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
