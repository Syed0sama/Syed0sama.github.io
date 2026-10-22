import type { IconType } from 'react-icons'
import { FaAws } from 'react-icons/fa'
import {
  LuAudioLines,
  LuBot,
  LuClock,
  LuCpu,
  LuDatabase,
  LuFileText,
  LuFolderSync,
  LuKey,
  LuLayers,
  LuNetwork,
  LuPlug,
  LuSearch,
  LuServer,
  LuShieldCheck,
  LuVolume2,
  LuWorkflow,
  LuWrench,
} from 'react-icons/lu'
import {
  SiAlibabacloud,
  SiClaude,
  SiDocker,
  SiGit,
  SiGithub,
  SiGmail,
  SiGnubash,
  SiGooglecalendar,
  SiHuggingface,
  SiJavascript,
  SiLangchain,
  SiLanggraph,
  SiLinux,
  SiMeta,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiFlask,
  SiOllama,
  SiOpenapiinitiative,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSap,
  SiTypescript,
} from 'react-icons/si'

type Skill = { name: string; icon: IconType; level?: string }

type Group = {
  title: string
  blurb: string
  icon: IconType
  skills: Skill[]
  wide?: boolean
}

const focus = [
  {
    title: 'AI & LLM Engineering',
    text: 'Local LLM apps, RAG over company documents, tool-calling agents, and fully offline voice assistants.',
    icon: LuBot,
  },
  {
    title: 'Production Data Engineering',
    text: 'Pipelines processing millions of records daily, and a real-time commission system with about 20 second latency.',
    icon: LuWorkflow,
  },
  {
    title: 'Full-Stack Delivery',
    text: 'React and Node.js front to back, with Python and Flask services, deployed with Docker on AWS.',
    icon: LuLayers,
  },
]

const groups: Group[] = [
  {
    title: 'AI & Agents',
    blurb: 'Models, retrieval, agents and voice.',
    icon: LuCpu,
    wide: true,
    skills: [
      { name: 'Ollama', icon: SiOllama },
      { name: 'Llama 3', icon: SiMeta },
      { name: 'Qwen 2.5', icon: SiAlibabacloud },
      { name: 'RAG', icon: LuSearch },
      { name: 'Chroma', icon: LuDatabase },
      { name: 'Vector Embeddings', icon: LuNetwork },
      { name: 'Agentic Workflows', icon: LuBot },
      { name: 'Tool Calling', icon: LuWrench },
      { name: 'MCP', icon: LuPlug },
      { name: 'Whisper (STT)', icon: LuAudioLines },
      { name: 'Piper (TTS)', icon: LuVolume2 },
      { name: 'AI-Assisted Dev (Claude)', icon: SiClaude },
    ],
  },
  {
    title: 'Languages & Frontend',
    blurb: 'What I write day to day.',
    icon: LuLayers,
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'React.js', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
    ],
  },
  {
    title: 'Backend & APIs',
    blurb: 'Services and integrations.',
    icon: LuServer,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Flask', icon: SiFlask },
      { name: 'RESTful APIs', icon: SiOpenapiinitiative },
      { name: 'Gmail API', icon: SiGmail },
      { name: 'Google Calendar API', icon: SiGooglecalendar },
      { name: 'OAuth 2.0', icon: LuKey },
      { name: 'SQL Optimization', icon: LuDatabase },
    ],
  },
  {
    title: 'SAP & Data Engineering',
    blurb: 'Enterprise data at scale.',
    icon: LuWorkflow,
    skills: [
      { name: 'SAP HANA SQL', icon: SiSap },
      { name: 'HANA Stored Procedures', icon: SiSap },
      { name: 'SAP Cloud', icon: SiSap },
      { name: 'ETL Pipelines', icon: LuWorkflow },
      { name: 'Data Transformation & Validation', icon: LuShieldCheck },
    ],
  },
  {
    title: 'Automation',
    blurb: 'Scheduled and file-based workflows.',
    icon: LuClock,
    skills: [
      { name: 'Shell Scripting', icon: SiGnubash },
      { name: 'SFTP', icon: LuFolderSync },
      { name: 'Cron Jobs', icon: LuClock },
      { name: 'n8n', icon: SiN8N, level: 'Basic' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    blurb: 'Packaging and deployment.',
    icon: LuServer,
    skills: [
      { name: 'AWS (EC2, S3)', icon: FaAws },
      { name: 'Docker', icon: SiDocker },
      { name: 'Docker Compose', icon: SiDocker },
      { name: 'Linux', icon: SiLinux },
    ],
  },
  {
    title: 'Databases & Tools',
    blurb: 'Storage and everyday tooling.',
    icon: LuDatabase,
    skills: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Redis', icon: SiRedis },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Technical Documentation', icon: LuFileText },
    ],
  },
]

const learning: Skill[] = [
  { name: 'LangChain', icon: SiLangchain },
  { name: 'LangGraph', icon: SiLanggraph },
  { name: 'Hugging Face', icon: SiHuggingface },
]

function Tile({ skill }: { skill: Skill }) {
  const Icon = skill.icon
  return (
    <li className="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_55%,transparent)] px-3 py-2.5 text-sm text-ink transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Icon className="h-[18px] w-[18px] shrink-0 text-beam" aria-hidden />
      <span className="leading-tight">{skill.name}</span>
      {skill.level && (
        <span className="ml-auto rounded-full bg-[var(--accent-dim)] px-2 py-0.5 text-[0.68rem] font-semibold text-beam">
          {skill.level}
        </span>
      )}
    </li>
  )
}

export default function Skills() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <p className="label-mono animate-fade-up">Stack</p>
      <h1 className="page-title animate-fade-up-delay-1 mt-2">Skills</h1>
      <p className="animate-fade-up-delay-2 mt-3 max-w-xl text-mute">
        The tools I build with, grouped by how I use them.
      </p>

      <div className="animate-fade-up-delay-3 mt-10 grid gap-4 md:grid-cols-3">
        {focus.map(({ title, text, icon: Icon }) => (
          <div key={title} className="panel p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-dim)] text-beam">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-mute">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {groups.map(({ title, blurb, icon: Icon, skills, wide }) => (
          <section
            key={title}
            className={`panel p-6 sm:p-7 ${wide ? 'lg:col-span-2' : ''}`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-dim)] text-beam">
                <Icon className="h-[18px] w-[18px]" aria-hidden />
              </span>
              <div>
                <h2 className="text-lg font-semibold leading-tight text-ink">{title}</h2>
                <p className="text-sm text-mute">{blurb}</p>
              </div>
            </div>
            <ul
              className={`mt-5 grid gap-2.5 ${
                wide ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2'
              }`}
            >
              {skills.map((s) => (
                <Tile key={s.name} skill={s} />
              ))}
            </ul>
          </section>
        ))}

        <section className="panel p-6 sm:p-7 lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent-dim)] text-signal">
              <LuWorkflow className="h-[18px] w-[18px]" aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-semibold leading-tight text-ink">Currently Learning</h2>
              <p className="text-sm text-mute">Next on my list for agent and model work.</p>
            </div>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {learning.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="flex items-center gap-2.5 rounded-xl border border-dashed border-[var(--accent)] px-3 py-2.5 text-sm text-ink"
              >
                <Icon className="h-[18px] w-[18px] text-signal" aria-hidden />
                {name}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}