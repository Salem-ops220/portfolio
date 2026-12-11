import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Github, Play, ShieldCheck, Sparkles, Terminal, X } from 'lucide-react'
import { PROFILE, PROJECTS, type ProjectCaseStudy } from '../../data/portfolio'
import { DeepSkynCaseStudy } from '../DeepSkynCaseStudy'
import { soundEngine } from '../../utils/sound'

interface WorkSectionProps {
  selectedProject: ProjectCaseStudy | null
  onSelectProject: (project: ProjectCaseStudy | null) => void
}

function ProjectVisualPreview({ project }: { project: ProjectCaseStudy }) {
  if (project.previewType === 'deepskyn') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B0E0D] text-white">
        {project.demoVideoUrl ? (
          <>
            <video
              src={project.demoVideoUrl}
              poster={project.posterUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/45" />
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] text-white/85">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#86B378]" />
                LIVE APP REEL · 2 VIDEOS
              </span>
              <span className="rounded-full bg-[#5E6E54]/85 px-2.5 py-1 text-white backdrop-blur-sm">
                135 SUITES PASS
              </span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90">
              <span>GEMINI 2.5 · MEDIAPIPE · VAULT</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-bold text-[#0A0A0A]">
                <Play className="h-2.5 w-2.5 fill-current" />
                WATCH DEMO &amp; FILM
              </span>
            </div>
          </>
        ) : null}
      </div>
    )
  }

  if (project.previewType === 'safrni') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0E0E10] text-white">
        {project.posterUrl ? (
          <>
            <img
              src={project.posterUrl}
              alt="SAFRNI live website preview"
              className="h-full w-full object-cover object-top opacity-95 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/45" />
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] text-white/90">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                LIVE · SAFRNI.ORG
              </span>
              <span className="rounded-full bg-[#0A0A0A]/80 px-2.5 py-1 text-amber-300 backdrop-blur-sm">
                EGYPT ON-SITE
              </span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/90">
              <span>REACT 19 · NESTJS · SUPABASE</span>
              <span className="rounded-full bg-amber-400 px-2.5 py-1 font-bold text-[#0A0A0A]">
                LIVE SITE ↗
              </span>
            </div>
          </>
        ) : null}
      </div>
    )
  }

  if (project.previewType === 'smartforgreen') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#121412] p-5 text-white">
        <div className="flex items-center justify-between font-mono text-[10px] text-white/55">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3 w-3 text-[#86B378]" />
            SMART FOR GREEN · DEVOPS
          </span>
          <span className="text-[#86B378]">LIVE PIPELINE</span>
        </div>

        <div className="my-4 space-y-2 font-mono text-[11px]">
          {[
            ['01', 'GitLab CI/CD', 'install → lint → test → build'],
            ['02', 'HashiCorp Vault', 'KV v2 centralized secrets'],
            ['03', 'AWS EC2 + SSM', 'Keyless Ubuntu deploy'],
          ].map(([step, name, desc]) => (
            <div
              key={step}
              className="flex items-center justify-between rounded border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-[#86B378]">{step}</span>
                <span className="font-bold text-white">{name}</span>
              </div>
              <span className="hidden text-[10px] text-white/50 sm:inline">{desc}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
          <span>DOCKER CONTAINERS</span>
          <span>ZERO EXPOSED SSH</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EFECE8] p-5 text-[#0A0A0A]">
      <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500">
        <span>REBOOTI TOUNSI · JAVA DESKTOP</span>
        <span className="rounded border border-black/20 px-2 py-0.5 text-[#0A0A0A]">RBAC GUI</span>
      </div>

      <div className="my-4 rounded border border-black/10 bg-white p-3.5 shadow-sm">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
          <span className="h-2 w-2 rounded-full bg-[#5E6E54]" />
          <span className="ml-2 font-mono text-[10px] text-neutral-400">AdminDashboard.java</span>
        </div>
        <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
          <div className="rounded bg-neutral-100 p-2">
            <span className="block text-neutral-400">ROLES</span>
            <span className="font-bold">Admin / User</span>
          </div>
          <div className="rounded bg-neutral-100 p-2">
            <span className="block text-neutral-400">ENGINE</span>
            <span className="font-bold">MySQL DB</span>
          </div>
          <div className="rounded bg-neutral-100 p-2">
            <span className="block text-neutral-400">ACCESS</span>
            <span className="font-bold">Secure Auth</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-black/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
        <span>JAVA · MYSQL</span>
        <span>ACCESSIBLE UI</span>
      </div>
    </div>
  )
}

export function WorkSection({ selectedProject, onSelectProject }: WorkSectionProps) {
  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject, onSelectProject])

  return (
    <section id="work" className="relative z-10 border-t border-black/[0.06]">
      {/* Pinned 3D Orbital Stage Chapter (`jump.fbx` scrubbed forwards & backwards by scroll!) */}
      <div
        id="work-stage"
        className="flex min-h-screen flex-col justify-between py-20 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                03 · CASE STUDIES &amp; SYSTEMS
              </p>
              <h2 className="text-[clamp(2.8rem,7vw,6.2rem)] font-medium leading-[0.92] tracking-[-0.045em] text-[#0A0A0A]">
                Selected Work.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
              <p className="max-w-[400px] rounded bg-white/75 p-2 text-[14px] leading-[1.6] text-neutral-600 backdrop-blur-sm sm:text-[15px]">
                Real websites and platforms built from 0 to live launch — helping agencies, brands,
                and founders showcase their work to the world. Click any project to watch live demos
                or visit it live.
              </p>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="inline-flex items-center gap-2 rounded-full bg-[#5E6E54] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all hover:bg-[#4A5941]"
              >
                <Github className="h-3.5 w-3.5" />
                See GitHub Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Open Center Viewport for Orbiting 3D Cards + Leaping Salem */}
        <div
          data-cursor="CLICK CARD"
          className="pointer-events-none mx-auto my-2 h-[340px] w-full max-w-[1440px] sm:h-[410px]"
        />

        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 sm:px-10">
          <span className="rounded bg-white/80 px-3 py-1.5 backdrop-blur-sm">
            3D ORBITAL SHOWCASE · SCROLL TO SCRUB LEAP MOTION
          </span>
          <span className="rounded bg-white/80 px-3 py-1.5 text-[#5E6E54] backdrop-blur-sm">
            CLICK ANY FLOATING 3D CARD TO INSPECT ↗
          </span>
        </div>
      </div>

      {/* Staggered Editorial Case Study Cards Below the Orbital Stage */}
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-12 sm:px-10 sm:pb-32">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              onClick={() => {
                soundEngine.playTick(600)
                onSelectProject(project)
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelectProject(project)
                }
              }}
              data-cursor="VIEW"
              className={`group flex flex-col overflow-hidden rounded-[4px] border border-black/10 bg-white/95 shadow-sm backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-black/30 hover:shadow-[0_24px_60px_rgba(10,10,10,0.08)] ${
                idx % 2 === 1 ? 'md:mt-14' : ''
              }`}
            >
              <div className="h-[250px] w-full overflow-hidden border-b border-black/10 sm:h-[270px]">
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ProjectVisualPreview project={project} />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-500">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[26px] font-medium tracking-[-0.03em] text-[#0A0A0A] sm:text-[30px]">
                      {project.title}
                    </h3>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/15 text-[#0A0A0A] transition-all duration-300 group-hover:bg-[#0A0A0A] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-1 text-[14px] font-medium text-neutral-500">{project.subtitle}</p>
                  <p className="mt-3 text-[14px] leading-[1.6] text-neutral-600">{project.summary}</p>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-black/10 pt-4">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                        {m.label}
                      </span>
                      <span className="text-[14px] font-semibold text-[#0A0A0A]">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Dedicated Full-Screen Cinema Case Study for DeepSkyn, Slide-Over Drawer for Other Projects */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && selectedProject.id === 'deepskyn' ? (
              <DeepSkynCaseStudy
                key="deepskyn-cinema"
                project={selectedProject}
                onClose={() => onSelectProject(null)}
              />
            ) : selectedProject ? (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => onSelectProject(null)}
                  className="fixed inset-0 z-[80] bg-black/45 backdrop-blur-[3px]"
                />

                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selectedProject.title} case study`}
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed bottom-0 right-0 top-0 z-[90] w-full max-w-[640px] overflow-y-auto bg-[#FAFAFA] p-6 shadow-2xl sm:p-10"
                >
                  <div className="flex items-center justify-between border-b border-black/10 pb-5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#5E6E54]">
                      {selectedProject.category} · {selectedProject.year}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playTick(440)
                        onSelectProject(null)
                      }}
                      data-cursor="CLOSE"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0A0A] text-white transition-transform hover:scale-105"
                      aria-label="Close case study"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-6 space-y-7">
                    <div>
                      <h3 className="text-[34px] font-medium leading-tight tracking-[-0.04em] text-[#0A0A0A] sm:text-[42px]">
                        {selectedProject.title}
                      </h3>
                      <p className="mt-1 text-[16px] text-neutral-600">{selectedProject.subtitle}</p>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                        {selectedProject.context}
                      </p>
                    </div>

                    <div className="h-[240px] overflow-hidden rounded-[4px] border border-black/10">
                      <ProjectVisualPreview project={selectedProject} />
                    </div>

                    <div className="grid grid-cols-3 gap-4 border-y border-black/10 py-4">
                      {selectedProject.metrics.map((m) => (
                        <div key={m.label}>
                          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                            {m.label}
                          </span>
                          <span className="text-[18px] font-semibold text-[#0A0A0A]">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <h4 className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#5E6E54]" />
                        ENGINEERING HIGHLIGHTS
                      </h4>
                      <ul className="space-y-3 text-[14px] leading-[1.65] text-neutral-700">
                        {selectedProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#5E6E54]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-3 flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                        <Sparkles className="h-3.5 w-3.5 text-[#5E6E54]" />
                        TECH STACK
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-black/10 bg-white px-3 py-1 font-mono text-[11px] text-[#0A0A0A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-3">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="LIVE SITE"
                          className="inline-flex items-center gap-2 rounded-full bg-[#5E6E54] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#4A5941]"
                        >
                          Visit Live Website
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="GITHUB"
                        className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800"
                      >
                        <Github className="h-4 w-4" />
                        Explore on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectProject(null)}
                        className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 hover:text-[#0A0A0A]"
                      >
                        Close Preview
                      </button>
                    </div>
                  </div>
                </motion.div>
              </>
            ) : null}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}
