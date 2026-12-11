import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Film,
  Github,
  Layers,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import type { ProjectCaseStudy } from '../data/portfolio'
import { soundEngine } from '../utils/sound'

interface DeepSkynCaseStudyProps {
  project: ProjectCaseStudy
  onClose: () => void
}

type VideoTab = 'demo' | 'commercial'
type ArchTab = 'runtime' | 'devops'

const RUNTIME_NODES = [
  {
    step: '01',
    title: 'React 19 + MediaPipe',
    tag: 'CLIENT VISION',
    detail: 'Face Mesh landmark extraction, HTML5 Canvas lesion heatmap & spatial false-positive filtering.',
  },
  {
    step: '02',
    title: 'NestJS + RolesGuard',
    tag: '20+ PRISMA MODELS',
    detail: 'JWT, Google OAuth 2.0, Email 2FA/OTP, PostgreSQL schema, Stripe billing & Socket.IO alerts.',
  },
  {
    step: '03',
    title: 'Gemini 2.5 + Groq AI',
    tag: 'MULTIMODAL AI',
    detail: 'Multi-angle skin analysis via Gemini 2.5 Flash + Groq skincare coach (COACH / GENERAL quotas).',
  },
  {
    step: '04',
    title: 'Accessibility & Habits',
    tag: '135 TEST SUITES',
    detail: 'Gamified Habit Tracker (XP, focus timer) + Web Speech API screen reader with live highlighting.',
  },
]

const DEVOPS_NODES = [
  {
    step: '01',
    title: '5-Stage GitLab CI/CD',
    tag: 'INSTALL → DOCKER',
    detail: 'Automated install, lint, 135 Jest/Vitest/RTL test suites, build & Alpine Docker stages.',
  },
  {
    step: '02',
    title: 'OIDC → Vault KV v2',
    tag: 'ZERO-TRUST SECRETS',
    detail: 'Dynamic secret injection via GitLab OIDC/JWT into HashiCorp Vault with zero hardcoded .env files.',
  },
  {
    step: '03',
    title: 'DinD → Sonatype Nexus 3',
    tag: 'PRIVATE REGISTRY',
    detail: 'Multi-stage Alpine Nginx SPA & pruned Node/Prisma images published to self-hosted Nexus 3.',
  },
  {
    step: '04',
    title: 'Compose + Prometheus',
    tag: 'OBSERVABILITY',
    detail: 'Multi-service Docker Compose orchestration verified end-to-end with Prometheus /metrics.',
  },
]

export function DeepSkynCaseStudy({ project, onClose }: DeepSkynCaseStudyProps) {
  const [videoTab, setVideoTab] = useState<VideoTab>('demo')
  const [archTab, setArchTab] = useState<ArchTab>('runtime')

  const youtubeUrl = project.youtubeId
    ? `https://www.youtube.com/watch?v=${project.youtubeId}`
    : undefined
  const youtubeEmbed = project.youtubeId
    ? `https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1`
    : undefined

  const archNodes = archTab === 'runtime' ? RUNTIME_NODES : DEVOPS_NODES

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-[4px]"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="DeepSkyn full case study"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-3 z-[90] overflow-y-auto rounded-[6px] border border-black/15 bg-[#FAFAFA] shadow-[0_40px_120px_rgba(0,0,0,0.45)] sm:inset-6 lg:inset-10"
      >
        {/* Sticky Editorial Cinema Bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#FAFAFA]/92 px-5 py-4 backdrop-blur-md sm:px-10">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#5E6E54]" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#5E6E54] sm:text-[11px]">
              FEATURED CASE STUDY · {project.year}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {youtubeUrl && (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="YOUTUBE"
                className="hidden items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] transition-colors hover:border-black sm:inline-flex"
              >
                <ExternalLink className="h-3 w-3" />
                YouTube Commercial
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                soundEngine.playTick(440)
                onClose()
              }}
              data-cursor="CLOSE"
              aria-label="Close case study"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0A0A] text-white transition-transform hover:scale-105"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mx-auto max-w-[1120px] space-y-12 px-5 py-8 sm:px-10 sm:py-12">
          {/* Hero Title + Video Mode Switcher */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                {project.context}
              </p>
              <h2 className="mt-2 text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[0.95] tracking-[-0.045em] text-[#0A0A0A]">
                {project.title}
              </h2>
              <p className="mt-2 max-w-[600px] text-[16px] leading-relaxed text-neutral-600 sm:text-[18px]">
                {project.subtitle}
              </p>
            </div>

            {/* Dual-Video Switcher Pill */}
            <div
              role="tablist"
              aria-label="DeepSkyn video showcase"
              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-black/12 bg-white p-1 shadow-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={videoTab === 'demo'}
                onClick={() => {
                  soundEngine.playTick(620)
                  setVideoTab('demo')
                }}
                data-cursor="DEMO"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
                  videoTab === 'demo'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-neutral-600 hover:text-[#0A0A0A]'
                }`}
              >
                <MonitorPlay className="h-3.5 w-3.5" />
                Live Product Demo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={videoTab === 'commercial'}
                onClick={() => {
                  soundEngine.playTick(620)
                  setVideoTab('commercial')
                }}
                data-cursor="FILM"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
                  videoTab === 'commercial'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-neutral-600 hover:text-[#0A0A0A]'
                }`}
              >
                <Film className="h-3.5 w-3.5" />
                Commercial Trailer
              </button>
            </div>
          </div>

          {/* 16:9 Cinema Stage */}
          <div
            data-dark-surface="true"
            className="overflow-hidden rounded-[6px] border border-black/15 bg-[#0A0C0B] shadow-[0_28px_80px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#86B378]" />
                <span>
                  {videoTab === 'demo'
                    ? 'DEEPSKYN.AI — REAL APPLICATION WALKTHROUGH'
                    : 'DEEPSKYN — COMMERCIAL TRAILER (YOUTUBE)'}
                </span>
              </div>
              <span className="hidden text-white/40 sm:inline">16:9 HD</span>
            </div>

            <div className="relative aspect-video w-full bg-black">
              {videoTab === 'demo' && project.demoVideoUrl ? (
                <video
                  key="demo-player"
                  src={project.demoVideoUrl}
                  poster={project.posterUrl}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              ) : youtubeEmbed ? (
                <iframe
                  key="youtube-player"
                  src={youtubeEmbed}
                  title="DeepSkyn Commercial Trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : null}
            </div>
          </div>

          {/* 4-Column Metrics Strip */}
          <div className="grid grid-cols-2 gap-4 border-y border-black/12 py-6 md:grid-cols-4">
            {[
              { label: 'Automated Tests', val: '135 Suites', sub: 'Jest · Vitest · RTL' },
              { label: 'Relational Schema', val: '20+ Models', sub: 'PostgreSQL · Prisma' },
              { label: 'CI/CD Pipeline', val: '5-Stage', sub: 'OIDC → Vault → Nexus' },
              { label: 'Dual AI Engine', val: 'Gemini + Groq', sub: 'Vision + Skincare Coach' },
            ].map((m) => (
              <div key={m.label}>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                  {m.label}
                </span>
                <span className="mt-1 block text-[22px] font-semibold tracking-[-0.03em] text-[#0A0A0A]">
                  {m.val}
                </span>
                <span className="font-mono text-[10px] text-[#5E6E54]">{m.sub}</span>
              </div>
            ))}
          </div>

          {/* Interactive Architecture Explorer (AI Runtime vs Zero-Trust DevOps) */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5E6E54]">
                  SYSTEM ARCHITECTURE
                </p>
                <h3 className="mt-1 text-[26px] font-medium tracking-[-0.03em] text-[#0A0A0A]">
                  Under The Hood
                </h3>
              </div>

              <div className="inline-flex items-center gap-1 rounded-full border border-black/12 bg-white p-1">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(560)
                    setArchTab('runtime')
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
                    archTab === 'runtime'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-neutral-600 hover:text-[#0A0A0A]'
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" />
                  AI &amp; App Runtime
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playTick(560)
                    setArchTab('devops')
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
                    archTab === 'devops'
                      ? 'bg-[#0A0A0A] text-white'
                      : 'text-neutral-600 hover:text-[#0A0A0A]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  DevOps &amp; Vault CI/CD
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {archNodes.map((node) => (
                <div
                  key={node.title}
                  className="flex flex-col justify-between rounded-[4px] border border-black/10 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between font-mono text-[10px]">
                      <span className="font-bold text-[#5E6E54]">{node.step}</span>
                      <span className="text-neutral-400">{node.tag}</span>
                    </div>
                    <h4 className="text-[16px] font-semibold tracking-[-0.02em] text-[#0A0A0A]">
                      {node.title}
                    </h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-neutral-600">
                      {node.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Engineering Contributions & Full Tech Stack */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h4 className="mb-4 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                <ShieldCheck className="h-4 w-4 text-[#5E6E54]" />
                MY ENGINEERING CONTRIBUTIONS
              </h4>
              <ul className="space-y-3.5 text-[14px] leading-[1.65] text-neutral-700">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5E6E54]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div>
                <h4 className="mb-4 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                  <Sparkles className="h-4 w-4 text-[#5E6E54]" />
                  COMPLETE TECH STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-black/10 bg-white px-3 py-1.5 font-mono text-[11px] text-[#0A0A0A]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-black/10 pt-6">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800"
                >
                  <Github className="h-4 w-4" />
                  GitHub Profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {youtubeUrl && (
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="YOUTUBE"
                    className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] transition-colors hover:border-black"
                  >
                    <Film className="h-4 w-4 text-[#5E6E54]" />
                    Watch Commercial ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  )
}
