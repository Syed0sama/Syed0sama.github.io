import { useState } from 'react'
import YouTubeFacade from '../components/YouTubeFacade'

type Section = { title: string; note?: string; items?: string[]; chips?: string[] }

type Project = {
  kind: string
  title: string
  summary: string
  stack: string[]
  stackLabel?: string
  video: string
  link?: { href: string; label: string }
  sections: Section[]
  featured?: boolean
}

const projects: Project[] = [
    {
    kind: 'Featured: offline AI',
    title: 'Voice Office Assistant: Fully Offline AI Assistant',
    summary:
      'A hands-free voice assistant that runs fully on-device. It handles email and calendar by voice and searches your local files, using local speech-to-text, a local LLM, and local text-to-speech. Only the Gmail and Calendar calls need internet.',
    stack: [
      'Python',
      'Flask',
      'faster-whisper',
      'Ollama',
      'Qwen 2.5 (3B)',
      'Piper TTS',
      'Gmail API',
      'Google Calendar API',
      'Server-Sent Events',
    ],
    stackLabel: 'Core Stack',
    video: 'sXwvSUpiBuQ',
    featured: true,
    sections: [
      {
        title: 'Offline Voice Pipeline',
        items: [
          'Hands-free voice assistant that runs fully on-device.',
          'faster-whisper for speech-to-text.',
          'Local Qwen 2.5 (3B) LLM via Ollama for drafting.',
          'Piper for text-to-speech.',
          'Only Gmail and Calendar calls need internet.',
        ],
      },
      {
        title: 'Email by Voice (Gmail API)',
        items: [
          'Summarize unread mail.',
          'Draft and send replies (reply / reply-all).',
          'Compose new emails with To/Cc.',
          'Send or open attachments.',
          'Voice and typed confirmation before sending.',
        ],
      },
      {
        title: 'Calendar by Voice (Google Calendar API)',
        items: [
          'Create, list, reschedule, cancel, invite, and conflict check.',
          'Rule-based date, time, and name parsing instead of the LLM.',
          'Read-back confirmation layer for dates, times, amounts, and currencies that catches speech-recognition errors and small-model hallucinations.',
        ],
      },
      {
        title: 'Local File Search',
        items: [
          'Ranked search over Excel, Word, PDF, CSV, and TXT files.',
          'Inverted index with IDF scoring.',
          'Fuzzy typo correction and background indexing.',
        ],
      },
      {
        title: 'Live Browser UI',
        items: [
          'Flask + SSE live interface.',
          'Agenda panels and file result cards.',
        ],
      },
    ],
  },
  {
    kind: 'Featured, built from scratch',
    title: 'Nexus AI: Enterprise-Grade Desktop AI Assistant',
    summary:
      'Privacy-focused, offline-capable AI desktop assistant built completely from scratch with a modular enterprise architecture. It understands natural language, executes system commands, automates workflows, and interacts with desktop applications through voice or text, powered by a local LLM (Ollama), with no reliance on assistant frameworks.',
    stack: [
      'Electron',
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Ollama',
      'FFmpeg',
      'Whisper.cpp',
      'OpenWakeWord',
      'PowerShell',
      'Windows APIs',
      'pnpm Monorepo',
    ],
    stackLabel: 'Core Stack',
    video: 'Bf-m1f3wM6U',
    featured: true,
    sections: [
      {
        title: 'Architecture',
        note: 'Modular service-oriented design: every major capability isolated into independent services.',
        chips: [
          'AI Brain',
          'Planner',
          'Command Router',
          'Executor',
          'Tool Manager',
          'Memory Engine',
          'Voice Engine',
          'Wake Word Engine',
          'Audio Capture',
          'Speech Recognition',
          'Text-to-Speech',
          'Automation Layer',
          'Database Layer',
          'Security Layer',
        ],
      },
      {
        title: 'AI Engine',
        items: [
          'Local LLM via Ollama with dynamic prompt generation',
          'Context-aware, multi-turn conversations with history',
          'Natural language command understanding & intelligent task planning',
          'Structured execution plans instead of hardcoded intent matching',
        ],
      },
      {
        title: 'Planner & Execution',
        items: [
          'AI-based planning with dynamic command selection',
          'Parameter extraction and multi-step task execution',
          'Modular command routing with extensible registry',
          'Automatic tool discovery and orchestration',
        ],
      },
      {
        title: 'Voice Assistant',
        items: [
          'Wake word detection with continuous mic listening',
          'Streaming audio capture and FFmpeg processing pipeline',
          'Speech-to-text via Whisper.cpp',
          'AI command processing with text-to-speech responses',
        ],
      },
      {
        title: 'Memory System',
        items: [
          'Persistent memory across conversations (profile, prefs, facts, relationships)',
          'Automatic memory extraction, validation, and scoring',
          'Context retrieval for smarter responses',
          'PostgreSQL-backed conversation history and AI context',
        ],
      },
      {
        title: 'Desktop Automation',
        items: [
          'Launch apps, control volume & brightness via Windows APIs / PowerShell',
          'Screenshots, clipboard management, and desktop notifications',
          'Battery info and system-level command execution',
          'Extensible, plugin-ready automation layer',
        ],
      },
      {
        title: 'Development Highlights',
        items: [
          'Built entirely from scratch: custom AI orchestration, planner, and executor',
          'Local-first inference for privacy and offline support',
          'Strong TypeScript typing, dependency isolation, and scalable monorepo structure',
          'Enterprise principles: modular architecture, reusable services, maintainable codebase',
        ],
      },
    ],
  },
  {
    kind: 'Featured: AI and RAG',
    title: 'Company Knowledge Assistant (RAG)',
    summary:
      "An AI-powered internal knowledge assistant that allows employees to ask questions about company policies and documents using natural language. The system retrieves relevant document chunks and uses them as context to generate grounded answers instead of relying solely on the LLM's general knowledge.",
    stack: [
      'React',
      'Node.js',
      'Express.js',
      'JavaScript',
      'Ollama',
      'nomic-embed-text',
      'ChromaDB',
      'RAG',
      'Docker',
      'REST API',
    ],
    video: '9wZ8rxItEWE',
    sections: [
      {
        title: 'What it does',
        items: [
          'Document ingestion and automatic text chunking.',
          'Semantic embeddings generated locally using Ollama and nomic-embed-text.',
          'Vector storage and similarity search using ChromaDB.',
          'Retrieval-Augmented Generation (RAG) pipeline for context-aware answers.',
          'Source retrieval showing the most relevant document chunks used for the answer.',
          'REST API backend built with Node.js and Express.js.',
          'Dockerized backend and ChromaDB environment for consistent deployment.',
        ],
      },
      {
        title: 'Architecture',
        chips: [
          'Document Loader',
          'Text Chunker',
          'Embedding Service',
          'ChromaDB',
          'Semantic Search',
          'Context Retrieval',
          'LLM Generation',
          'Source Attribution',
        ],
      },
    ],
  },
  {
    kind: 'Featured: MERN stack',
    title: 'Food Delivery App (MERN)',
    summary: 'Responsive MERN app to simplify food ordering for customers and restaurant owners.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    video: 'Kdfp-EkRTWs',
    sections: [
      {
        title: 'Features',
        items: [
          'Location-based ordering, menu customization, search, filters, interactive ordering UI.',
          'Cart updates allow removing items before checkout. Conditional Navbar states.',
        ],
      },
      { title: 'Future Enhancements', chips: ['Loyalty programs', 'Payment options', 'Admin dashboard'] },
    ],
  },
  {
    kind: 'Web: React and TypeScript',
    title: 'Janjua Brothers & Enterprises: Corporate Website',
    summary:
      'A modern, responsive corporate website for a construction and enterprise company, built with React, TypeScript, and Tailwind CSS. The site presents services, project highlights, and company credibility through a clean, professional layout designed for trust and lead generation.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'Responsive Design'],
    video: 'r1Pnm8RFpSo',
    link: { href: 'https://janjuabrotherss.com/', label: 'Visit live site' },
    sections: [
      {
        title: 'Highlights',
        items: [
          'Fully responsive layout optimized for desktop, tablet, and mobile.',
          'Service-focused sections showcasing construction and enterprise offerings.',
          'Modern UI with Tailwind CSS: consistent typography, spacing, and visual hierarchy.',
          'Type-safe React components for maintainable, scalable frontend architecture.',
        ],
      },
    ],
  },
  {
    kind: 'Web: React and TypeScript',
    title: 'Pakcelerant: Landing Page',
    summary:
      'A polished marketing landing page for Pakcelerant, built with React, TypeScript, and Tailwind CSS. Designed to communicate the brand value proposition clearly, drive user engagement, and convert visitors through a focused, high-impact single-page experience.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'Landing Page'],
    video: 'QbzmnuwB6aM',
    sections: [
      {
        title: 'Highlights',
        items: [
          'Conversion-focused landing page with clear hero, features, and call-to-action sections.',
          'Smooth, modern UI built with Tailwind CSS utility-first styling.',
          'Component-based React architecture with full TypeScript type safety.',
          'Responsive design ensuring a consistent experience across all screen sizes.',
        ],
      },
    ],
  },
]

const otherProjects = [
  'Sudoku Solver',
  'Power switching using DPDT relay',
  'Security door lock system using transistors and SPDT relay',
  'Burglar Alarm using PIR sensor and transistor',
  'Elevator controller using FPGA',
  'Object Detection using OpenCV',
  'Molasses Tank',
]

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((p) => (
        <li key={p} className="flex gap-3 text-sm leading-relaxed text-mute">
          <span className="mt-2 h-1 w-1 shrink-0 bg-signal" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="skill-chip">
          {t}
        </span>
      ))}
    </div>
  )
}

function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false)

  return (
    <article
      className={`project-card panel flex flex-col p-0 ${
        p.featured ? 'lg:col-span-2 lg:grid lg:grid-cols-2' : ''
      }`}
    >
      <YouTubeFacade
        id={p.video}
        title={`${p.title} demo`}
        className={p.featured ? 'lg:h-full lg:min-h-[320px] lg:aspect-auto' : ''}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="text-xs text-mute">{p.kind}</span>
        <h2 className="mt-1 text-xl font-semibold leading-snug text-ink sm:text-2xl">{p.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-mute">{p.summary}</p>

        <div className="mt-5">
          {p.stackLabel && (
            <h3 className="text-sm font-semibold text-signal">{p.stackLabel}</h3>
          )}
          <Chips items={p.stack} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="btn-ghost"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Hide details' : 'Show details'}
          </button>
          {p.link && (
            <a href={p.link.href} target="_blank" rel="noreferrer" className="btn-primary">
              {p.link.label}
            </a>
          )}
        </div>

        {open && (
          <div className="mt-6 space-y-6 border-t border-[var(--border)] pt-6">
            {p.sections.map((s) => (
              <div key={s.title}>
                <h3 className="text-sm font-semibold text-signal">{s.title}</h3>
                {s.note && <p className="mt-2 text-sm text-mute">{s.note}</p>}
                {s.items && <BulletList items={s.items} />}
                {s.chips && <Chips items={s.chips} />}
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <p className="label-mono animate-fade-up">Build</p>
      <h1 className="page-title animate-fade-up-delay-1 mt-2">Projects</h1>
      <p className="animate-fade-up-delay-2 mt-3 max-w-xl text-mute">
        Selected builds across AI, web, IoT, and systems. Press play on any card to watch the demo.
      </p>

      <div className="animate-fade-up-delay-3 mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}

        <article className="panel p-6 sm:p-7">
          <span className="text-xs text-mute">09/2021 to 06/2022</span>
          <h2 className="mt-1 text-xl font-semibold text-ink">FYP: IoT Based Smart Highway</h2>
          <BulletList
            items={[
              'IoT Based Smart Street Lights: cloud-controlled with sensor data.',
              'Speed Detection: upload details to cloud.',
              'Automatic watering system for roadside plants.',
            ]}
          />
        </article>

        <article className="panel p-6 sm:p-7">
          <h2 className="text-xl font-semibold text-ink">Other Projects</h2>
          <Chips items={otherProjects} />
        </article>
      </div>
    </main>
  )
}
