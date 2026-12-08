import type { ReactNode } from 'react';
import { useId } from 'react';
import { GraduationCap, Briefcase, Code } from 'lucide-react';

type ExperienceEntry = {
  type: 'work' | 'education';
  title: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
  icon: ReactNode;
  color: string;
};

const experiences: ExperienceEntry[] = [
  {
    type: 'work',
    title: 'Applied AI Engineer',
    organization: 'Lindy',
    location: 'San Francisco, CA · Remote',
    period: 'Jan 2026 – Present',
    bullets: [
      'Multi-tenant AI agent SaaS with thousands of customers, HIPAA and SOC 2 Type II compliant.',
      'Cut clinician documentation time 30–40% and note drafting time from 90 to 20 seconds by leading the build of a multi-agent system that turns recorded patient visits into draft clinical notes.',
      'Built the multi-agent workflow: LangGraph agents (voice capture, speech-to-text, summary, EHR intent) pass state over A2A and call tools through MCP, with shared tool authorization and encryption.',
      'Improved answer relevance and cut hallucinations with hybrid retrieval: BM25 keyword search, dense vector search, metadata filtering, and graph-linked patient records.',
      'Cut LLM token cost 30% by routing simple agent steps to a smaller model and sending fewer, better-ranked RAG chunks per prompt, with token usage and cost tracked in production.',
      'Made continuous deployment safe with production evaluation of the agents: model evals, A/B tests, drift detection, and automatic rollback.',
      'Deployed the inference stack on Google Cloud (Vertex AI, Cloud Run, Cloud SQL, Pub/Sub) with autoscaling under HIPAA controls.',
    ],
    icon: <Briefcase className="h-5 w-5" />,
    color: '#00F0FF',
  },
  {
    type: 'work',
    title: 'AI Engineer',
    organization: 'Acquire.com',
    location: 'San Francisco, CA · Remote',
    period: 'Jul 2024 – Dec 2025',
    bullets: [
      'Marketplace for buying and selling startups and online businesses with 500k+ users.',
      'Took three AI product features from 0 to 1 end to end, from the Next.js front end through back-end jobs and Terraform infrastructure.',
      'Increased buyer–seller replies 41% in an A/B test with AI conversation starters: an OpenAI model writes 3–5 questions per listing as validated JSON, with retry, fallback, Langfuse tracing, and Redis caching.',
      'Increased invites 23% and offers 5.1% over filters alone by matching buyers to listings with OpenAI embeddings and pgvector similarity search, plus an LLM explanation of each match.',
      "Gave every accepted offer a diligence plan, with 83% of tasks kept without edits, through a Celery job that redacts PII (Presidio) before an OpenAI model adapts an M&A advisor's checklist.",
    ],
    icon: <Code className="h-5 w-5" />,
    color: '#7000FF',
  },
  {
    type: 'work',
    title: 'AI Engineer',
    organization: 'Orbital Education',
    location: 'Dallas, TX · On-site',
    period: 'Jun 2021 – Jun 2024',
    bullets: [
      'Group of British-curriculum international schools for ages 2–18, with about 5,000 students.',
      'Cut ad-hoc report requests 15–20% with an LLM chatbot that answers staff questions about attendance, grades, and records for 5,000+ students through OpenAI function calling, with role-based access.',
      'Cut teacher grading time 24–58% with rubric-based LLM grading that returns scores and feedback as structured output for teachers to approve.',
      'Led a team of three engineers: technical planning, mentoring, Java code reviews, and quality processes with QA, through to production delivery.',
    ],
    icon: <Code className="h-5 w-5" />,
    color: '#00F0FF',
  },
  {
    type: 'work',
    title: 'Software Engineer',
    organization: 'Q2 Holdings',
    location: 'Austin, TX · On-site',
    period: 'May 2020 – May 2021',
    bullets: [
      'Digital banking SaaS (NYSE: QTWO) used by about 450 financial institutions in 2020.',
      'Built TypeScript (Node.js) and Python microservices, secure REST APIs (OAuth 2.0, PostgreSQL, Redis), and RabbitMQ messaging on AWS for a banking platform with 500,000+ users.',
      'Helped set up CI/CD and testing standards adopted by 15+ teams: Jenkins, GitHub Actions, and Docker pipelines with automated testing that lowered deployment risk.',
    ],
    icon: <Briefcase className="h-5 w-5" />,
    color: '#7000FF',
  },
  {
    type: 'work',
    title: 'Software Engineer, Part-Time',
    organization: 'Bottle Rocket',
    location: 'Dallas, TX · On-site',
    period: 'Mar 2019 – May 2020',
    bullets: [
      'Built and maintained client web apps in React and Node.js, built Express.js REST APIs that connect third-party services, and shipped releases to AWS through GitHub Actions.',
      'Fixed front-end and API performance problems (memory leaks, blocking event-loop work, slow APIs, extra re-renders) using Chrome DevTools, the React Profiler, and the Node.js inspector.',
    ],
    icon: <Briefcase className="h-5 w-5" />,
    color: '#00F0FF',
  },
  {
    type: 'education',
    title: "Bachelor's Degree in Computer Science",
    organization: 'Fontbonne University',
    location: 'St. Louis, MO',
    period: 'Aug 2016 – May 2020',
    bullets: [],
    icon: <GraduationCap className="h-5 w-5" />,
    color: '#7000FF',
  },
];

function ExperienceCard({ exp }: { exp: ExperienceEntry }) {
  return (
    <div className="glass flex h-full min-w-0 flex-col rounded-xl border border-[#222]/80 p-5 text-left transition-colors duration-300 hover:border-[#00F0FF]/25 sm:p-6">
      <div className="mb-3 flex gap-4">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11"
          style={{ background: `${exp.color}18`, color: exp.color }}
        >
          {exp.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-sm font-medium text-[#00F0FF]">{exp.period}</span>
            <span className="text-xs uppercase tracking-wider text-[#E0E0E0]/40">
              {exp.type === 'work' ? 'Work' : 'Education'}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-[#E0E0E0] sm:text-xl">{exp.title}</h3>
          <p className="mt-0.5 text-sm text-[#E0E0E0]/65">
            {exp.organization}
            {exp.location ? ` · ${exp.location}` : ''}
          </p>
        </div>
      </div>

      {exp.bullets.length > 0 ? (
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#E0E0E0]/80 sm:text-[0.9375rem]">
          {exp.bullets.map((item, i) => (
            <li key={i} className="marker:text-[#00F0FF]/50">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function zigzagPolylinePoints(steps: number, width = 8, height = 1000): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = t * height;
    const x = i % 2 === 0 ? width * 0.2 : width * 0.8;
    pts.push(`${x},${y}`);
  }
  return pts.join(' ');
}

function Experience() {
  const spineGradId = useId().replace(/:/g, '');

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-[#E0E0E0] sm:text-5xl">
            EDUCATION & <span className="text-gradient">EXPERIENCES</span>
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#E0E0E0]/65 sm:text-lg">
            7+ years of shipping software, from React and Node.js apps to multi-agent AI in healthcare, banking, marketplaces, and education.
          </p>
        </div>

        {/* Mobile vertical rail (behind cards) */}
        <div
          className="pointer-events-none absolute left-8 top-40 bottom-0 z-0 w-px -translate-x-1/2 bg-gradient-to-b from-[#00F0FF]/35 via-[#7000FF]/25 to-[#00F0FF]/15 md:hidden"
          aria-hidden
        />

        {/* Center zigzag spine (md+): SVG polyline down the middle */}
        <div
          className="pointer-events-none absolute left-1/2 top-40 bottom-0 z-0 hidden w-5 max-w-[1.25rem] -translate-x-1/2 md:block"
          aria-hidden
        >
          <svg
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
            viewBox="0 0 8 1000"
          >
            <defs>
              <linearGradient id={spineGradId} x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#7000FF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            <polyline
              fill="none"
              stroke={`url(#${spineGradId})`}
              strokeWidth="1.35"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
              points={zigzagPolylinePoints(48)}
            />
          </svg>
        </div>

        <div className="relative z-[1] space-y-10 md:space-y-14">
          {experiences.map((exp, index) => {
            const cardOnLeft = index % 2 === 1;

            return (
              <article key={index} className="relative z-[1] grid grid-cols-1 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
                {/* Mobile: node on rail */}
                <div
                  className="pointer-events-none absolute left-8 top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#00F0FF] bg-[#080808] shadow-[0_0_10px_rgba(0,240,255,0.35)] md:hidden"
                  aria-hidden
                />

                {/* Desktop: horizontal arm from spine toward card */}
                <div
                  className={`pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-px w-12 -translate-y-1/2 md:block lg:w-16 ${
                    cardOnLeft
                      ? '-translate-x-full bg-gradient-to-r from-transparent via-[#00F0FF]/45 to-[#00F0FF]/70'
                      : 'bg-gradient-to-r from-[#00F0FF]/70 via-[#00F0FF]/45 to-transparent'
                  } `}
                  aria-hidden
                />

                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#00F0FF] bg-[#080808] shadow-[0_0_14px_rgba(0,240,255,0.4)] md:block"
                  aria-hidden
                />

                {cardOnLeft ? (
                  <>
                    <div className="min-w-0 pl-10 md:col-start-1 md:row-start-1 md:pl-0 md:pr-6 md:pt-0">
                      <div className="mx-auto w-full max-w-xl md:ml-auto md:mr-0">
                        <ExperienceCard exp={exp} />
                      </div>
                    </div>
                    <div className="hidden min-h-[1px] md:col-start-2 md:block" aria-hidden />
                  </>
                ) : (
                  <>
                    <div className="hidden min-h-[1px] md:col-start-1 md:block" aria-hidden />
                    <div className="min-w-0 pl-10 md:col-start-2 md:row-start-1 md:pl-6 md:pt-0">
                      <div className="mx-auto w-full max-w-xl md:ml-0 md:mr-auto">
                        <ExperienceCard exp={exp} />
                      </div>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
