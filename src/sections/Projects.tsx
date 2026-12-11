import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';

import * as TooltipPrimitive from '@radix-ui/react-tooltip';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { asset, cn } from '@/lib/utils';

/** Portfolio discipline categories for visitor filtering. */
export type ProjectCategory = 'ai-agents' | 'rag-search' | 'llm-features' | 'full-stack' | 'cloud-devops';

export const PROJECT_CATEGORY_OPTIONS: {
  id: ProjectCategory | 'all';
  label: string;
  ariaLabel: string;
}[] = [
  { id: 'all', label: 'ALL', ariaLabel: 'All projects' },
  { id: 'ai-agents', label: 'Agents', ariaLabel: 'AI Agents & Multi-Agent Systems' },
  { id: 'rag-search', label: 'RAG', ariaLabel: 'RAG & Search' },
  { id: 'llm-features', label: 'LLM Apps', ariaLabel: 'LLM Product Features' },
  { id: 'full-stack', label: 'Full-Stack', ariaLabel: 'Full-Stack Web & APIs' },
  { id: 'cloud-devops', label: 'Cloud', ariaLabel: 'Cloud & DevOps' },
];

export interface ResumeHighlight {
  id: string;
  title: string;
  org: string;
  description: string;
  /** Discipline categories for portfolio filtering (see PROJECT_CATEGORY_OPTIONS). */
  categories: ProjectCategory[];
  /** Decorative card cover image (not shown in the detail view). */
  cover: string;
  /** Optional; card badges use `details.techStack` when present. */
  tags?: string[];
  /** When set, the card shows a GitHub link. */
  githubUrl?: string;
  /** When set, the card shows a link to the live app. */
  liveUrl?: string;
  details?: {
    overview: string;
    /** Real project screenshots or diagrams for the detail view. Omit if none. */
    images?: string[];
    /** Taller detail modal viewport for architecture diagrams and dense visuals. */
    largeMedia?: boolean;
    challenge: string;
    solution: string;
    outcome: string;
    techStack: string[];
  };
}

const highlights: ResumeHighlight[] = [
  {
    id: 'roomcraft-planner',
    categories: ['llm-features', 'full-stack', 'cloud-devops'],
    title: 'RoomCraft: AI-Assisted 3D Room Planner',
    org: 'Personal Project',
    cover: '/data_thumb.jpg',
    liveUrl: 'https://roomcraft-planner.web.app',
    description:
      'A 3D room planner with a Gemini assistant whose suggested changes are schema-checked and run through the same layout rules in the browser and on a FastAPI server, live on Firebase and Render.',
    details: {
      overview:
        'RoomCraft is a browser-based 3D room planner, live at roomcraft-planner.web.app. You lay out a room in 3D, save versions, share them by link, and ask an AI assistant to suggest changes to the layout.',
      challenge:
        'Model output can’t be trusted to follow the layout rules, so every suggestion has to be checked before it touches the room. The browser and the server must agree on those rules. The app also had to run on free hosting tiers with AI spend that can never run away.',
      solution:
        'The front end is React 19 and TypeScript on Vite. React Three Fiber and drei draw the 3D scene, Zustand holds the room being edited with undo and redo, and Zod validates data, including everything exchanged with the assistant. A separate Python 3.12 FastAPI server calls Gemini (gemini-3.8-flash, falling back to gemini-3.5-flash-lite when the main model is rate-limited, retired or failing) in a fixed JSON format. Each suggested change becomes a strict Pydantic object before any rules run. The JSON Schema, furniture catalog and test cases live in a shared folder used by both browser and server, so both apply the same rules. Firebase Auth (anonymous or Google) and firebase-admin verify each visitor, and Firestore stores rooms, versions, share links and a 20-requests-per-day limit per person. Playwright runs the browser tests.',
      outcome:
        'The app runs end to end on free plans: Firebase Hosting, Auth and Firestore on the Spark plan, and the Dockerized server on Render. Gemini’s thinking level is set to low, because the default level took 167 seconds to plan a small room. The Gemini key uses prepaid credit with auto top-up off, so AI cost is capped; if credit runs out, the assistant reports that it is unavailable instead of failing.',
      techStack: [
        'React 19',
        'TypeScript',
        'Vite',
        'React Three Fiber',
        'drei',
        'Zustand',
        'Tailwind CSS 4',
        'React Router',
        'Zod',
        'Playwright',
        'Python',
        'FastAPI',
        'Pydantic',
        'Gemini',
        'Firebase',
        'Firestore',
        'Docker',
        'Render',
      ],
    },
  },
  {
    id: 'clinical-notes-multi-agent',
    categories: ['ai-agents', 'rag-search', 'cloud-devops'],
    title: 'Multi-Agent Clinical Documentation (HIPAA)',
    org: 'Lindy',
    cover: '/heart_thumb.jpg',
    description:
      'Led the build of a multi-agent system that turns recorded patient visits into draft clinical notes, cutting clinician documentation time 30–40% and note drafting from 90 to 20 seconds.',
    details: {
      overview:
        'At Lindy, a multi-tenant AI agent SaaS that is HIPAA and SOC 2 Type II compliant, I led the build of a multi-agent system that turns recorded patient visits into draft clinical notes for clinicians to review.',
      challenge:
        'Clinicians spend a large share of their day writing notes. The system had to turn recorded visits into accurate draft notes, ground them in the right patient records, and do all of it under HIPAA controls.',
      solution:
        'LangGraph agents for voice capture, speech-to-text, summary, and EHR intent pass state to each other over A2A and call tools through MCP, with shared tool authorization and encryption. Hybrid retrieval (BM25 keyword search, dense vector search, metadata filtering, and graph-linked patient records) improves answer relevance and cuts hallucinations. The inference stack runs on Google Cloud (Vertex AI, Cloud Run, Cloud SQL, Pub/Sub) with autoscaling under HIPAA controls.',
      outcome:
        'Clinician documentation time dropped 30–40%, and note drafting time fell from 90 seconds to 20 seconds.',
      techStack: ['LangGraph', 'A2A', 'MCP', 'Hybrid Search', 'Vertex AI', 'Cloud Run', 'Cloud SQL', 'Pub/Sub'],
    },
  },
  {
    id: 'llm-cost-routing-evals',
    categories: ['ai-agents', 'cloud-devops'],
    title: 'LLM Cost Routing & Production Agent Evals',
    org: 'Lindy',
    cover: '/galaxy_thumb.jpg',
    description:
      'Cut LLM token cost 30% with model routing and tighter RAG context, and made continuous deployment safe with model evals, A/B tests, drift detection, and automatic rollback.',
    details: {
      overview:
        'Running agents for thousands of customers makes both cost and reliability matter. I worked on lowering token spend and on making it safe to ship agent changes continuously.',
      challenge:
        'Every agent step sent to a large model costs tokens, and every prompt packed with extra retrieved chunks costs more. Shipping agent changes often also risks quality regressions that are hard to spot.',
      solution:
        'Simple agent steps are routed to a smaller model, and prompts get fewer, better-ranked RAG chunks. Token usage and cost are tracked in production. Agents are evaluated in production with model evals, A/B tests, and drift detection, with automatic rollback when something regresses.',
      outcome: 'LLM token cost fell 30%, and continuous deployment of agent changes became safe.',
      techStack: ['Model Routing', 'RAG', 'LLM Evals', 'A/B Testing', 'Drift Detection', 'Token & Cost Tracking', 'Google Cloud'],
    },
  },
  {
    id: 'ai-conversation-starters',
    categories: ['llm-features', 'full-stack'],
    title: 'AI Conversation Starters for a Startup Marketplace',
    org: 'Acquire.com',
    cover: '/neural_thumb.jpg',
    description:
      'An OpenAI model writes 3–5 questions per listing as validated JSON to help buyers start conversations, increasing buyer–seller replies 41% in an A/B test.',
    details: {
      overview:
        'Acquire.com is a marketplace for buying and selling startups and online businesses, with 500k+ users. I built AI conversation starters that suggest questions a buyer can ask about a listing.',
      challenge:
        'Buyers often don’t know what to ask first, so conversations stall. Generated questions had to be reliable enough to show on every listing, and fast and cheap enough to serve at marketplace scale.',
      solution:
        'An OpenAI model writes 3–5 questions per listing as validated JSON. Retries and a fallback handle bad or failed responses, Langfuse traces each call, and Redis caches the results. The feature runs end to end, from the Next.js front end through back-end jobs and Terraform-managed infrastructure.',
      outcome: 'Buyer–seller replies increased 41% in an A/B test.',
      techStack: ['OpenAI', 'Next.js', 'Structured Output (JSON)', 'Langfuse', 'Redis', 'Terraform', 'A/B Testing'],
    },
  },
  {
    id: 'buyer-listing-matching',
    categories: ['rag-search', 'llm-features'],
    title: 'Embedding-Based Buyer–Listing Matching',
    org: 'Acquire.com',
    cover: '/data_thumb.jpg',
    description:
      'Matched buyers to listings with OpenAI embeddings and pgvector similarity search, plus an LLM explanation of each match, increasing invites 23% and offers 5.1% over filters alone.',
    details: {
      overview:
        'Buyers on Acquire.com found listings through filters. I built matching that suggests relevant listings to each buyer and explains why each one fits.',
      challenge:
        'Filters only catch what a buyer thinks to filter for. Good matches are often similar in meaning rather than in exact field values, and a match is more useful when the buyer understands why it was suggested.',
      solution:
        'Buyers and listings are represented with OpenAI embeddings and matched with pgvector similarity search in PostgreSQL. An LLM writes a short explanation of each match.',
      outcome: 'Invites increased 23% and offers 5.1% compared with filters alone.',
      techStack: ['OpenAI Embeddings', 'pgvector', 'PostgreSQL', 'LLM Explanations', 'Next.js'],
    },
  },
  {
    id: 'diligence-plans',
    categories: ['llm-features'],
    title: 'Automated Diligence Plans with PII Redaction',
    org: 'Acquire.com',
    cover: '/nlp_thumb.jpg',
    description:
      'A Celery job redacts PII with Presidio, then an OpenAI model adapts an M&A advisor’s checklist into a diligence plan for every accepted offer, with 83% of tasks kept without edits.',
    details: {
      overview:
        'After an offer is accepted, the buyer and seller need a diligence plan. I built a job that generates one automatically for every accepted offer.',
      challenge:
        'Every deal is different, so a generic checklist doesn’t fit. Deal data also contains personal information that shouldn’t be sent to a model.',
      solution:
        'A Celery background job redacts PII with Presidio, then an OpenAI model adapts an M&A advisor’s checklist to the specific deal.',
      outcome: 'Every accepted offer now gets a diligence plan, and 83% of the generated tasks are kept without edits.',
      techStack: ['Celery', 'Presidio', 'PII Redaction', 'OpenAI', 'Python'],
    },
  },
  {
    id: 'school-data-chatbot',
    categories: ['llm-features', 'ai-agents'],
    title: 'Staff Data Chatbot with Role-Based Access',
    org: 'Orbital Education',
    cover: '/education_thumb.jpg',
    description:
      'An LLM chatbot answers staff questions about attendance, grades, and records for 5,000+ students through OpenAI function calling, cutting ad-hoc report requests 15–20%.',
    details: {
      overview:
        'Orbital Education is a group of British-curriculum international schools for ages 2–18, with about 5,000 students. I built a chatbot that lets staff ask questions about student data in plain language.',
      challenge:
        'Staff regularly needed one-off reports on attendance, grades, and records, which created a queue of manual requests. A self-serve tool also had to respect who is allowed to see which student data.',
      solution:
        'The chatbot uses OpenAI function calling to look up attendance, grades, and records, with role-based access control so each staff member only sees what their role allows.',
      outcome: 'Ad-hoc report requests dropped 15–20%.',
      techStack: ['OpenAI', 'Function Calling', 'RBAC', 'Python'],
    },
  },
  {
    id: 'llm-rubric-grading',
    categories: ['llm-features'],
    title: 'Rubric-Based LLM Grading for Teachers',
    org: 'Orbital Education',
    cover: '/education_thumb.jpg',
    description:
      'LLM grading against teacher rubrics returns scores and feedback as structured output for teachers to approve, cutting grading time 24–58%.',
    details: {
      overview:
        'Grading takes a large share of teachers’ time. I built rubric-based LLM grading that drafts scores and feedback while keeping the teacher in control.',
      challenge:
        'Grades have to follow each assignment’s rubric, and teachers need to stay responsible for the final grade.',
      solution:
        'An LLM grades work against the rubric and returns scores and feedback as structured output. Teachers review and approve each result before it is final.',
      outcome: 'Teacher grading time dropped 24–58%.',
      techStack: ['LLM', 'Structured Output', 'Rubric Grading', 'Human-in-the-Loop'],
    },
  },
  {
    id: 'banking-microservices',
    categories: ['full-stack', 'cloud-devops'],
    title: 'Banking Platform Microservices & CI/CD',
    org: 'Q2 Holdings',
    cover: '/data_thumb.jpg',
    description:
      'Built TypeScript and Python microservices, secure REST APIs, and RabbitMQ messaging on AWS for a digital banking platform with 500,000+ users, and helped set CI/CD standards adopted by 15+ teams.',
    details: {
      overview:
        'Q2 Holdings (NYSE: QTWO) builds digital banking SaaS, used by about 450 financial institutions in 2020. I worked on services for a banking platform with 500,000+ users.',
      challenge:
        'Banking services must be secure and reliable, and many teams deploying changes need shared standards to keep releases low-risk.',
      solution:
        'Built TypeScript (Node.js) and Python microservices and secure REST APIs with OAuth 2.0, PostgreSQL, and Redis, plus RabbitMQ messaging on AWS. Helped set up CI/CD and testing standards using Jenkins, GitHub Actions, and Docker pipelines with automated testing.',
      outcome: 'The CI/CD and testing standards were adopted by 15+ teams and lowered deployment risk.',
      techStack: ['TypeScript', 'Node.js', 'Python', 'OAuth 2.0', 'PostgreSQL', 'Redis', 'RabbitMQ', 'AWS', 'Jenkins', 'GitHub Actions', 'Docker'],
    },
  },
];

const projectIdSet = new Set(highlights.map((h) => h.id));

function parseProjectHash(): string | null {
  if (typeof window === 'undefined') return null;
  const m = window.location.hash.match(/^#project=(.+)$/);
  if (!m?.[1]) return null;
  try {
    const id = decodeURIComponent(m[1]);
    return projectIdSet.has(id) ? id : null;
  } catch {
    return null;
  }
}

/** Shared frame for all project detail media (single image or carousel). */
const DETAIL_MEDIA_FRAME =
  'relative w-full min-w-0 overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#0c0c0c]';
const DETAIL_MEDIA_VIEWPORT =
  'relative flex w-full min-h-[min(42vh,22rem)] items-center justify-center overflow-hidden bg-[#0c0c0c] sm:min-h-[min(50vh,28rem)]';
const DETAIL_MEDIA_VIEWPORT_LARGE =
  'relative flex w-full min-h-[min(50vh,28rem)] items-center justify-center overflow-hidden bg-[#0c0c0c] sm:min-h-[min(58vh,34rem)] lg:min-h-[min(64vh,40rem)]';
const DETAIL_MEDIA_IMAGE_CLASS =
  'absolute inset-0 h-full w-full object-contain object-center';
const DETAIL_MEDIA_FADE_MS = 280;

/** Tech stack pill surface (card body). */
const CHIP_PILL_SURFACE_CLASS = 'border border-[#00F0FF]/25 bg-[#00F0FF]/10 text-[#E0E0E0]/95';

/** Category filter pills above the project grid. */
const CATEGORY_FILTER_PILL =
  'inline-flex shrink-0 items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm';
const CATEGORY_FILTER_PILL_ACTIVE =
  'border-[#00F0FF]/60 bg-[#00F0FF]/15 text-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.12)]';
const CATEGORY_FILTER_PILL_INACTIVE =
  'border-[#2a2a2a] bg-[#0c0c0c]/80 text-[#E0E0E0]/70 hover:border-[#00F0FF]/35 hover:bg-[#00F0FF]/8 hover:text-[#E0E0E0]';

const CATEGORY_TOOLTIP_CONTENT =
  'border border-[#2a2a2a] bg-[#121212] text-[#E0E0E0] shadow-[0_4px_24px_rgba(0,0,0,0.45)] [&>svg]:fill-[#121212]';

/** Card overlays — borderless frosted glass (50% tint, blur, depth shadow). */
const CARD_OVERLAY_GLASS =
  'rounded-full bg-black/50 text-[#E8ECEF] shadow-[0_2px_16px_rgba(0,0,0,0.35)] backdrop-blur-lg backdrop-saturate-[1.25] transition-[background-color,box-shadow,color,transform] duration-300 ease-out';
const CARD_OVERLAY_GLASS_HOVER =
  'hover:bg-black/62 hover:text-white hover:shadow-[0_6px_26px_rgba(0,0,0,0.42),0_0_18px_rgba(0,240,255,0.08)]';

/** Same pill style on project cards and in the detail modal tech stack. */
const TECH_STACK_PILL_CLASS = cn(
  'inline-flex items-center rounded-full px-2.5 py-1 text-xs sm:px-3 sm:py-1.5 sm:text-sm',
  CHIP_PILL_SURFACE_CLASS
);

/** Max stack pills on the project card; remainder summarized as “N more”. */
const CARD_TECH_PREVIEW_MAX = 5;

/** Default number of project cards shown before “View more”. */
const PORTFOLIO_PREVIEW_MAX = 6;

/** Card image + top scrim; org badge and optional GitHub overlay. */
const CARD_IMAGE_WRAPPER = 'relative h-48 overflow-hidden bg-[#0c0c0c]';
const CARD_IMAGE_CLASS =
  'h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100';
const CARD_IMAGE_SCRIM =
  'pointer-events-none absolute inset-x-0 top-0 z-[5] h-[4.5rem] bg-gradient-to-b from-black/50 via-black/20 to-transparent';
const CARD_ORG_BADGE =
  'absolute top-2.5 left-2.5 z-10 max-w-[calc(100%-5rem)] rounded-full px-2.5 py-1';
const CARD_ORG_BADGE_TEXT = 'truncate text-xs font-medium tracking-wide';
const CARD_OVERLAY_ACTIONS = 'absolute top-2.5 right-2.5 z-10 flex gap-1.5';
const CARD_ACTION_BUTTON =
  'inline-flex h-10 w-10 shrink-0 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/60 focus-visible:ring-offset-0 active:scale-100 hover:scale-[1.06] sm:h-9 sm:w-9';
const CARD_BODY =
  'relative flex flex-1 flex-col overflow-hidden p-5 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-0 before:h-24 before:bg-gradient-to-b before:from-[#0A0A0A] before:via-[#0A0A0A]/40 before:to-transparent before:content-[""]';
const CARD_BODY_INNER = 'relative z-[1] flex flex-1 flex-col';
/** "View case study" button pinned to the bottom of each card (44px tall for touch). */
const CARD_CTA_BUTTON =
  'inline-flex min-h-11 items-center gap-2 rounded-full border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-5 text-sm font-medium text-[#00F0FF] transition-all duration-300 hover:border-[#00F0FF] hover:bg-[#00F0FF]/20 hover:shadow-[0_0_20px_rgba(0,240,255,0.18)] group-hover:border-[#00F0FF]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]';

function cardTechBadges(item: ResumeHighlight): string[] {
  return item.details?.techStack ?? item.tags ?? [];
}

function cardTechPreview(item: ResumeHighlight): { visible: string[]; more: number } {
  const full = cardTechBadges(item);
  return {
    visible: full.slice(0, CARD_TECH_PREVIEW_MAX),
    more: Math.max(0, full.length - CARD_TECH_PREVIEW_MAX),
  };
}

function ProjectDetailBackground() {
  return (
    <div className="project-detail-animated-bg" aria-hidden>
      <div className="project-detail-animated-bg__layer">
        <div className="project-detail-animated-bg__orb project-detail-animated-bg__orb--cyan" />
        <div className="project-detail-animated-bg__orb project-detail-animated-bg__orb--purple" />
        <div className="project-detail-animated-bg__orb project-detail-animated-bg__orb--accent" />
      </div>
      <div className="project-detail-animated-bg__veil" />
    </div>
  );
}

function DetailImageGallery({
  images,
  title,
  large = false,
}: {
  images: string[];
  title: string;
  large?: boolean;
}) {
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const n = images.length;
  const multi = n > 1;
  const activeIndex = n > 0 ? active % n : 0;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setActive(0);
  }, [images]);

  const go = (delta: number) => {
    if (n === 0) return;
    setActive((a) => (a + delta + n) % n);
  };

  const altBase = `${title} — project visuals`;
  const fadeMs = reduceMotion ? 0 : DETAIL_MEDIA_FADE_MS;

  if (n === 0) return null;

  return (
    <div className={DETAIL_MEDIA_FRAME}>
      <div
        className={large ? DETAIL_MEDIA_VIEWPORT_LARGE : DETAIL_MEDIA_VIEWPORT}
        role={multi ? 'region' : undefined}
        aria-roledescription={multi ? 'carousel' : undefined}
        aria-label={multi ? `${title} project images` : undefined}
      >
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === activeIndex ? altBase : ''}
            aria-hidden={i !== activeIndex}
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            className={cn(
              DETAIL_MEDIA_IMAGE_CLASS,
              i === activeIndex ? 'z-[1] opacity-100' : 'z-0 opacity-0 pointer-events-none',
              !reduceMotion && 'transition-opacity ease-in-out'
            )}
            style={{ transitionDuration: `${fadeMs}ms` }}
          />
        ))}

        {multi ? (
          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-[3] flex items-center justify-between px-2 sm:px-3">
            <button
              type="button"
              aria-label="Previous image"
              className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-md bg-black/50 text-[#00F0FF]/90 backdrop-blur-md transition-colors hover:bg-black/65 hover:text-[#00F0FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/40 sm:h-9 sm:w-9"
              onClick={() => go(-1)}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next image"
              className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-md bg-black/50 text-[#00F0FF]/90 backdrop-blur-md transition-colors hover:bg-black/65 hover:text-[#00F0FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/40 sm:h-9 sm:w-9"
              onClick={() => go(1)}
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        ) : null}
      </div>

      {multi ? (
        <div className="flex items-center justify-center gap-2 border-t border-[#222]/80 px-3 py-2.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Image ${i + 1} of ${n}`}
              aria-current={i === activeIndex ? 'true' : undefined}
              className={cn(
                'h-1.5 rounded-full transition-[width,background-color] duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00F0FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]',
                i === activeIndex ? 'w-6 bg-[#00F0FF]' : 'w-1.5 bg-[#E0E0E0]/25 hover:bg-[#E0E0E0]/45'
              )}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

interface HighlightCardProps {
  item: ResumeHighlight;
  index: number;
  isDetailOpen: boolean;
  onDetailOpenChange: (open: boolean) => void;
}

type ProjectDetails = NonNullable<ResumeHighlight['details']>;

/** Full-screen case-study view for one project. Rendered inside the card's <Dialog>. */
function ProjectDetailContent({ item, details }: { item: ResumeHighlight; details: ProjectDetails }) {
  return (
    <DialogContent
      overlayClassName="bg-[#050505]"
      className={cn(
        'relative fixed inset-0 z-50 flex h-[100dvh] max-h-[100dvh] w-full max-w-none translate-x-0 translate-y-0 flex-col overflow-hidden rounded-none border-0 bg-[#050505] p-0 text-[#E0E0E0] shadow-none sm:max-w-none',
        '[&>[data-slot=dialog-close]]:z-[100] [&>[data-slot=dialog-close]]:top-5 [&>[data-slot=dialog-close]]:right-5 sm:[&>[data-slot=dialog-close]]:top-6 sm:[&>[data-slot=dialog-close]]:right-6',
        '[&>[data-slot=dialog-close]]:inline-flex [&>[data-slot=dialog-close]]:h-8 [&>[data-slot=dialog-close]]:w-8 [&>[data-slot=dialog-close]]:items-center [&>[data-slot=dialog-close]]:justify-center [&>[data-slot=dialog-close]]:rounded-none [&>[data-slot=dialog-close]]:border-0 [&>[data-slot=dialog-close]]:bg-transparent [&>[data-slot=dialog-close]]:p-0 [&>[data-slot=dialog-close]]:opacity-70 [&>[data-slot=dialog-close]]:shadow-none [&>[data-slot=dialog-close]]:transition-opacity [&>[data-slot=dialog-close]]:duration-200 [&>[data-slot=dialog-close]]:hover:opacity-100 [&>[data-slot=dialog-close]]:data-[state=open]:bg-transparent',
        '[&>[data-slot=dialog-close]]:outline-none [&>[data-slot=dialog-close]]:ring-0 [&>[data-slot=dialog-close]]:ring-offset-0 [&>[data-slot=dialog-close]]:focus-visible:opacity-100 [&>[data-slot=dialog-close]]:focus-visible:outline-none',
        '[&>[data-slot=dialog-close]_svg]:size-5 [&>[data-slot=dialog-close]_svg]:text-[#E0E0E0] [&>[data-slot=dialog-close]_svg]:transition-colors [&>[data-slot=dialog-close]_svg]:duration-200 [&>[data-slot=dialog-close]:hover_svg]:text-[#00F0FF]'
      )}
    >
      <ProjectDetailBackground />
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-y-contain">
        <div className="px-4 pb-10 pt-16 sm:px-10 sm:pb-12 sm:pt-20">
          <DialogHeader className="space-y-2 pb-8 pr-12 text-left sm:pb-10 sm:pr-14">
            <DialogTitle className="text-3xl text-[#E0E0E0] sm:text-4xl lg:text-5xl">{item.title}</DialogTitle>
            <DialogDescription className="text-lg text-[#E0E0E0]/65 sm:text-xl">{item.org}</DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-10 sm:gap-12">
            <section>
              <h3 className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-white sm:text-lg lg:text-xl">
                Overview
              </h3>
              <p className="text-base leading-relaxed text-[#E0E0E0]/90 sm:text-lg lg:text-xl">{details.overview}</p>
            </section>

            {details.images?.length ? (
              <div className="w-full min-w-0">
                <DetailImageGallery
                  key={item.id}
                  images={details.images}
                  title={item.title}
                  large={details.largeMedia}
                />
              </div>
            ) : null}

            <section>
              <h3 className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-white sm:text-lg lg:text-xl">
                Challenge
              </h3>
              <p className="text-base leading-relaxed text-[#E0E0E0]/90 sm:text-lg lg:text-xl">{details.challenge}</p>
            </section>

            <section>
              <h3 className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-white sm:text-lg lg:text-xl">
                Solution
              </h3>
              <p className="text-base leading-relaxed text-[#E0E0E0]/90 sm:text-lg lg:text-xl">{details.solution}</p>
            </section>

            <section>
              <h3 className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-white sm:text-lg lg:text-xl">
                Outcome
              </h3>
              <p className="text-base leading-relaxed text-[#E0E0E0]/90 sm:text-lg lg:text-xl">{details.outcome}</p>
            </section>

            <section>
              <h3 className="mb-4 text-base font-semibold uppercase tracking-[0.18em] text-white sm:text-lg lg:text-xl">
                Tech stack
              </h3>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0 sm:gap-2.5">
                {details.techStack.map((tech, i) => (
                  <li key={`${item.id}-tech-${i}`} className="m-0 p-0">
                    <span className={TECH_STACK_PILL_CLASS}>{tech}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

function HighlightCard({ item, isDetailOpen, onDetailOpenChange }: HighlightCardProps) {
  const image = asset(item.cover);
  const { visible: techPreview, more: techMoreCount } = cardTechPreview(item);
  const techRemainderLabel = cardTechBadges(item).slice(CARD_TECH_PREVIEW_MAX).join(', ');
  const details = item.details;

  /**
   * Clicking anywhere on the card opens the case study (mouse/touch convenience).
   * Keyboard and screen-reader users get the real "View case study" button below.
   */
  const openFromCardClick = (event: MouseEvent<HTMLElement>) => {
    if (!details) return;
    const target = event.target as Element;
    // Links and buttons inside the card do their own thing.
    if (target.closest('a, button')) return;
    // Don't open while the visitor is selecting text to copy.
    if (window.getSelection()?.toString()) return;
    onDetailOpenChange(true);
  };

  const card = (
    <article
      onClick={openFromCardClick}
      className={cn(
        'group relative glass flex h-full flex-col overflow-hidden rounded-xl transition-all duration-300 hover:border-[#00F0FF]/30',
        details &&
          'cursor-pointer hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,240,255,0.08)] motion-reduce:hover:translate-y-0'
      )}
    >
      <div className={CARD_IMAGE_WRAPPER}>
        <img src={image} alt="" aria-hidden className={CARD_IMAGE_CLASS} />
        <div className={CARD_IMAGE_SCRIM} aria-hidden />
        <div className={cn(CARD_ORG_BADGE, CARD_OVERLAY_GLASS)}>
          <span className={CARD_ORG_BADGE_TEXT}>{item.org}</span>
        </div>
        {item.githubUrl || item.liveUrl ? (
          <div className={CARD_OVERLAY_ACTIONS}>
            {item.liveUrl ? (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the live app for ${item.title}`}
                title="Open live app"
                className={cn(CARD_ACTION_BUTTON, CARD_OVERLAY_GLASS, CARD_OVERLAY_GLASS_HOVER)}
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            ) : null}
            {item.githubUrl ? (
              <a
                href={item.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open GitHub repository for ${item.title}`}
                title="View code on GitHub"
                className={cn(CARD_ACTION_BUTTON, CARD_OVERLAY_GLASS, CARD_OVERLAY_GLASS_HOVER)}
              >
                <Github className="h-4 w-4" aria-hidden />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={CARD_BODY}>
        <div className={CARD_BODY_INNER}>
          <h3 className="text-lg font-semibold text-[#E0E0E0] mb-2 line-clamp-2 group-hover:text-[#00F0FF] transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-[#E0E0E0]/60 mb-4 line-clamp-3">{item.description}</p>
          <div className="flex flex-wrap gap-2">
            {techPreview.map((tech, i) => (
              <span key={`${item.id}-card-tech-${i}`} className={TECH_STACK_PILL_CLASS}>
                {tech}
              </span>
            ))}
            {techMoreCount > 0 ? (
              <span
                className={cn(TECH_STACK_PILL_CLASS, 'border-[#E0E0E0]/20 bg-[#E0E0E0]/8 text-[#E0E0E0]/75')}
                title={techRemainderLabel || undefined}
                aria-label={`${techMoreCount} more technologies: ${techRemainderLabel}`}
              >
                {techMoreCount} more
              </span>
            ) : null}
          </div>

          {details ? (
            <div className="mt-auto pt-5">
              <DialogTrigger asChild>
                <button type="button" className={CARD_CTA_BUTTON}>
                  View case study
                  <span className="sr-only">: {item.title}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                    aria-hidden
                  />
                </button>
              </DialogTrigger>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );

  if (!details) return card;

  // The dialog content is a sibling of the card (not inside it), so clicks inside the
  // dialog never bubble up to the card's click handler and re-open it.
  return (
    <Dialog open={isDetailOpen} onOpenChange={onDetailOpenChange}>
      {card}
      <ProjectDetailContent item={item} details={details} />
    </Dialog>
  );
}

function filterHighlights(category: ProjectCategory | 'all'): ResumeHighlight[] {
  if (category === 'all') return highlights;
  return highlights.filter((item) => item.categories.includes(category));
}

function scrollToProjectsSection() {
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Projects() {
  const [detailOpenId, setDetailOpenId] = useState<string | null>(() => parseProjectHash());
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filteredHighlights = filterHighlights(activeCategory);
  const hasMoreThanPreview = filteredHighlights.length > PORTFOLIO_PREVIEW_MAX;
  const visibleHighlights = showAllProjects
    ? filteredHighlights
    : filteredHighlights.slice(0, PORTFOLIO_PREVIEW_MAX);
  const hiddenCount = Math.max(0, filteredHighlights.length - PORTFOLIO_PREVIEW_MAX);
  const activeCategoryLabel =
    PROJECT_CATEGORY_OPTIONS.find((o) => o.id === activeCategory)?.ariaLabel ?? 'All projects';

  useEffect(() => {
    const onHashChange = () => {
      setDetailOpenId(parseProjectHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const base = `${window.location.pathname}${window.location.search}`;
    const nextHash = detailOpenId ? `#project=${encodeURIComponent(detailOpenId)}` : '';
    if (detailOpenId) {
      const desired = `${base}${nextHash}`;
      if (`${base}${window.location.hash}` !== desired) {
        window.history.replaceState(window.history.state, '', desired);
      }
    } else if (window.location.hash.match(/^#project=/)) {
      window.history.replaceState(window.history.state, '', base);
    }
  }, [detailOpenId]);

  useEffect(() => {
    setShowAllProjects(false);
  }, [activeCategory]);

  useEffect(() => {
    if (!detailOpenId || showAllProjects) return;
    const index = filteredHighlights.findIndex((item) => item.id === detailOpenId);
    if (index >= PORTFOLIO_PREVIEW_MAX) setShowAllProjects(true);
  }, [detailOpenId, filteredHighlights, showAllProjects]);

  useEffect(() => {
    if (!detailOpenId) return;
    const stillVisible = visibleHighlights.some((item) => item.id === detailOpenId);
    if (!stillVisible) setDetailOpenId(null);
  }, [detailOpenId, visibleHighlights]);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mb-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#E0E0E0] mb-4">
            SHIPPED <span className="text-gradient">PROJECTS</span>
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#E0E0E0]/65 sm:text-lg">
            AI products I&apos;ve taken to production, each with the problem it solved, how it was built, and the measured result.
          </p>
        </div>

        <div
          className="mb-8 flex justify-center"
          role="group"
          aria-label="Filter projects by category"
        >
          <TooltipProvider delayDuration={200}>
            <div className="flex w-full max-w-4xl flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {PROJECT_CATEGORY_OPTIONS.map((option) => {
                const isActive = activeCategory === option.id;
                const categoryId = option.id;
                const count =
                  categoryId === 'all'
                    ? highlights.length
                    : highlights.filter((h) => h.categories.includes(categoryId)).length;
                return (
                  <TooltipPrimitive.Root key={option.id}>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        aria-label={option.ariaLabel}
                        aria-pressed={isActive}
                        onClick={() => setActiveCategory(option.id)}
                        className={cn(
                          CATEGORY_FILTER_PILL,
                          isActive ? CATEGORY_FILTER_PILL_ACTIVE : CATEGORY_FILTER_PILL_INACTIVE
                        )}
                      >
                        {option.label}
                        <span
                          className={cn(
                            'ml-1.5 tabular-nums',
                            isActive ? 'text-[#00F0FF]/80' : 'text-[#E0E0E0]/40'
                          )}
                          aria-hidden
                        >
                          ({count})
                        </span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="top" sideOffset={8} className={CATEGORY_TOOLTIP_CONTENT}>
                      {option.ariaLabel}
                    </TooltipContent>
                  </TooltipPrimitive.Root>
                );
              })}
            </div>
          </TooltipProvider>
        </div>

        {filteredHighlights.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleHighlights.map((item) => {
                const index = highlights.findIndex((h) => h.id === item.id);
                return (
                  <HighlightCard
                    key={item.id}
                    item={item}
                    index={index >= 0 ? index : 0}
                    isDetailOpen={detailOpenId === item.id}
                    onDetailOpenChange={(open) => setDetailOpenId(open ? item.id : null)}
                  />
                );
              })}
            </div>

            {hasMoreThanPreview ? (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    if (showAllProjects) {
                      setShowAllProjects(false);
                      requestAnimationFrame(() => {
                        requestAnimationFrame(() => scrollToProjectsSection());
                      });
                    } else {
                      setShowAllProjects(true);
                    }
                  }}
                  aria-expanded={showAllProjects}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#00F0FF]/50 bg-[#00F0FF]/10 px-6 text-sm font-medium text-[#00F0FF] transition-all duration-300 hover:border-[#00F0FF] hover:bg-[#00F0FF]/20 hover:glow-cyan sm:h-12 sm:px-8"
                >
                  {showAllProjects
                    ? 'View less'
                    : `View more (${hiddenCount} more)`}
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <p className="text-center text-base text-[#E0E0E0]/55 sm:text-lg">
            No projects in <span className="text-[#E0E0E0]/80">{activeCategoryLabel}</span> yet. Try
            another filter.
          </p>
        )}
      </div>
    </section>
  );
}

export default Projects;
