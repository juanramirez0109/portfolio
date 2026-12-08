import { Bot, Cloud, Gauge, LayoutTemplate, Rocket, Search, ServerCog, Sparkles } from 'lucide-react';

const services = [
  {
    title: 'Rapid Prototyping (0 → 1)',
    description:
      'Turn an idea into a working product fast, covering the front end, API, data model, and deployment, so you can test it with real users.',
    icon: <Rocket className="h-6 w-6" />,
    color: '#00F0FF',
  },
  {
    title: 'Full-Stack Web Apps',
    description:
      'Build React and Next.js front ends with TypeScript, backed by Python (FastAPI) or Node.js (Express) APIs and PostgreSQL and Redis.',
    icon: <LayoutTemplate className="h-6 w-6" />,
    color: '#7000FF',
  },
  {
    title: 'Multi-Agent AI Systems',
    description:
      'Design LangGraph agent workflows on Claude, OpenAI, and Gemini, with tools over MCP, agent-to-agent (A2A) state passing, and shared authorization.',
    icon: <Bot className="h-6 w-6" />,
    color: '#00F0FF',
  },
  {
    title: 'LLM Product Features',
    description:
      'Ship AI features users actually rely on, such as generated content, matching, grading, and assistants, using structured output, retries, fallbacks, and caching.',
    icon: <Sparkles className="h-6 w-6" />,
    color: '#7000FF',
  },
  {
    title: 'RAG & Hybrid Search',
    description:
      'Build retrieval that combines BM25 keyword search with vector search, embeddings, pgvector, metadata filters, and graph-linked data.',
    icon: <Search className="h-6 w-6" />,
    color: '#00F0FF',
  },
  {
    title: 'Evals, A/B Tests & Cost Control',
    description:
      'Measure AI in production with LLM evals, A/B tests, Langfuse tracing, and drift detection, then cut token cost through model routing.',
    icon: <Gauge className="h-6 w-6" />,
    color: '#7000FF',
  },
  {
    title: 'Secure & Compliant AI',
    description:
      'Handle sensitive data with PII redaction, role-based access control, and encryption, following HIPAA and SOC 2 practices.',
    icon: <ServerCog className="h-6 w-6" />,
    color: '#00F0FF',
  },
  {
    title: 'Cloud & DevOps',
    description:
      'Deploy on Google Cloud and AWS with Terraform, Docker, Kubernetes, and CI/CD pipelines in GitHub Actions and Jenkins.',
    icon: <Cloud className="h-6 w-6" />,
    color: '#7000FF',
  },
];

function ServicesFromMe() {
  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00F0FF]/5 to-transparent pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-[#E0E0E0] sm:text-5xl">
            WHAT I <span className="text-gradient">BUILD</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#E0E0E0]/65 sm:text-lg">
            End-to-end help, from the first prototype to measured, secure AI features in production.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group glass flex h-full flex-col rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00F0FF]/30"
              style={{ borderColor: `${service.color}20` }}
            >
              <div
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                style={{
                  background: `${service.color}15`,
                  color: service.color,
                }}
              >
                {service.icon}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[#E0E0E0] transition-colors group-hover:text-[#00F0FF]">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#E0E0E0]/65">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesFromMe;
