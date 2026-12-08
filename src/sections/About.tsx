import { MapPin, Code2, Brain, GraduationCap } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const facts = [
  { label: 'Location', value: PROFILE.location, Icon: MapPin, color: '#00F0FF' },
  { label: 'Current role', value: 'Applied AI Engineer at Lindy', Icon: Code2, color: '#7000FF' },
  { label: 'Focus', value: 'Full-stack web apps, multi-agent AI, RAG, LLM evals', Icon: Brain, color: '#00F0FF' },
  { label: 'Degree', value: 'B.S., Computer Science — Fontbonne University', Icon: GraduationCap, color: '#7000FF' },
];

function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-[#E0E0E0] sm:text-5xl">
            ABOUT <span className="text-gradient">ME</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[#E0E0E0]/65 sm:text-lg">
            Who I am, how I work, and the kind of AI products I build.
          </p>
        </div>

        <div className="w-full space-y-5 text-base leading-relaxed text-[#E0E0E0]/75 sm:text-lg">
          <p>
            I&apos;m a full-stack engineer and AI builder with 7+ years in software and 5+ years shipping AI products to
            production in healthcare, banking, marketplaces, and education.
          </p>
          <p>
            I take ideas from 0 to 1 fast: React and Next.js front ends, Python and TypeScript APIs, cloud
            infrastructure, and multi-agent LLM workflows on Claude, OpenAI, and Gemini.
          </p>
          <p>
            I measure what I ship. That includes A/B tests, LLM evals, tracing, and token cost tracking. Features I&apos;ve
            built lifted marketplace replies 41%, and a HIPAA-compliant multi-agent system I led cut clinician note time
            30–40%.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {facts.map(({ label, value, Icon, color }) => (
            <div
              key={label}
              className="glass rounded-xl p-6 text-center transition-all duration-300 hover:border-[#00F0FF]/30"
            >
              <div
                className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ background: `${color}1A` }}
              >
                <Icon className="h-6 w-6" style={{ color }} />
              </div>
              <h3 className="mb-1 font-semibold text-[#E0E0E0]">{label}</h3>
              <p className="text-sm text-[#E0E0E0]/60">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
