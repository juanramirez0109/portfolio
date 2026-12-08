import { Bot, Cloud, Gauge, LayoutTemplate, Search, Server } from 'lucide-react';

const skillCategories = [
  {
    name: 'Front End',
    icon: <LayoutTemplate className="w-6 h-6" />,
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML/CSS', 'React Profiler', 'Chrome DevTools'],
    color: '#00F0FF',
  },
  {
    name: 'Back End & APIs',
    icon: <Server className="w-6 h-6" />,
    skills: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'Redis', 'Celery', 'RabbitMQ'],
    color: '#7000FF',
  },
  {
    name: 'AI & Agents',
    icon: <Bot className="w-6 h-6" />,
    skills: ['Claude', 'OpenAI', 'Gemini', 'Vertex AI', 'LangGraph', 'LangChain', 'Multi-Agent Systems', 'MCP', 'A2A'],
    color: '#00F0FF',
  },
  {
    name: 'Retrieval (RAG)',
    icon: <Search className="w-6 h-6" />,
    skills: ['Hybrid Search (BM25 + Vector)', 'Embeddings', 'pgvector', 'Metadata Filters', 'Graph-Linked Data'],
    color: '#7000FF',
  },
  {
    name: 'Ship & Measure',
    icon: <Gauge className="w-6 h-6" />,
    skills: ['A/B Testing', 'LLM Evals', 'Langfuse Tracing', 'Token & Cost Tracking', 'PII Redaction', 'RBAC'],
    color: '#00F0FF',
  },
  {
    name: 'Cloud & DevOps',
    icon: <Cloud className="w-6 h-6" />,
    skills: ['Google Cloud', 'AWS', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins', 'CI/CD'],
    color: '#7000FF',
  },
];

function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7000FF]/5 to-transparent pointer-events-none" />

      <div className="relative mx-auto w-full max-w-7xl">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#E0E0E0] mb-4">
            TECHNICAL <span className="text-gradient">SKILLS</span>
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#E0E0E0]/65 sm:text-lg">
            The languages, frameworks, and platforms I use to build, measure, and ship AI products end to end.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="skill-card glass rounded-xl p-6 hover:border-[#00F0FF]/30 transition-all duration-300 group"
              style={{ borderColor: `${category.color}20` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="p-2 rounded-lg"
                  style={{
                    background: `${category.color}15`,
                    color: category.color,
                  }}
                >
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#E0E0E0] group-hover:text-[#00F0FF] transition-colors">
                  {category.name}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 text-sm rounded-full bg-[#0A0A0A] text-[#E0E0E0]/70 border border-[#222] hover:border-[#00F0FF]/50 hover:text-[#00F0FF] transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <svg
          className="absolute top-1/2 left-0 w-full h-full -translate-y-1/2 pointer-events-none opacity-20"
          style={{ zIndex: -1 }}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00F0FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#7000FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="url(#lineGradient)" strokeWidth="1" />
        </svg>
      </div>
    </section>
  );
}

export default Skills;
