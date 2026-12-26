'use client';

import { useParams, useRouter } from 'next/navigation';
import { getConfig } from '@/lib/config-loader';
import { fromSlug } from '@/lib/project-slug';
import { motion } from 'framer-motion';
import Image from 'next/image';
import DeckViewer from '@/components/projects/DeckViewer';
import ToolLogos from '@/components/projects/ToolLogos';
import {
  ArrowLeft, ExternalLink, Tag,
  Layers, ChevronRight, FileText, Target, Lightbulb, Workflow
} from 'lucide-react';

const config = getConfig();
const ALL_PROJECTS: any[] = config.projects as any[];

const SECTION_COLOR: Record<string, string> = {
  'Product & Tech Projects': '#2563eb',
  'Business Strategy & GTM Projects': '#dc2626',
  'Case Competitions': '#16a34a',
  'Product Case Studies': '#ea580c',
};

// Convert a hex color to a very light tint for backgrounds
function hexToAccentBg(hex: string): string {
  // Return 12% opacity version using 8-digit hex
  return hex + '1f';
}

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const project = fromSlug(slug, ALL_PROJECTS);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4 bg-white">
        <p className="text-gray-400 text-sm">Project not found.</p>
        <button onClick={() => router.back()} className="text-xs text-gray-600 underline">Go back</button>
      </div>
    );
  }

  const accent = (project as any).accentColor ?? SECTION_COLOR[project.section ?? 'Product & Tech Projects'] ?? '#2563eb';
  const accentBg = hexToAccentBg(accent);
  const hasDeck = !!project.embedUrl;
  const links: { name: string; url: string }[] = project.links ?? [];

  return (
    <div className="grid-paper min-h-screen w-full font-sans text-ink">

      {/* Sticky nav */}
      <div className="sticky top-0 z-40 bg-white/75 border-b border-ink/8 backdrop-blur-xl">
        <div className="w-full px-6 sm:px-10 py-3 flex items-center justify-between gap-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink-2 hover:bg-ink hover:text-white transition-colors shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <div className="hidden sm:flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-faint min-w-0">
            <span className="font-medium">Projects</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="text-ink-2 truncate">{project.sidebarTitle || project.title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {links.map((l: any) => (
              l.name === 'Deck' && hasDeck ? (
                <button key={l.name}
                  onClick={() => document.getElementById('project-deck')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-1.5 text-[13px] font-semibold rounded-full px-3.5 py-1.5 bg-ink text-white hover:bg-ink-2 transition-colors">
                  <FileText className="h-3.5 w-3.5" />
                  {l.name}
                </button>
              ) : (
                <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[13px] font-semibold rounded-full px-3.5 py-1.5 bg-ink text-white hover:bg-ink-2 transition-colors">
                  <ExternalLink className="h-3.5 w-3.5" />
                  {l.name}
                </a>
              )
            ))}
          </div>
        </div>
      </div>

      {/* Full-width hero image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full relative"
      >
        {project.imageFit === 'full' ? (
          <div className="w-full px-0 sm:px-10 sm:pt-10">
            <div className="relative w-full max-w-6xl mx-auto aspect-[16/9] sm:rounded-[28px] overflow-hidden bg-gray-950 sm:shadow-[0_24px_70px_rgba(16,20,27,0.22)] sm:ring-1 sm:ring-ink/10">
              <Image src={project.images[0].src} alt={project.title} fill className="object-cover" priority sizes="(min-width: 1280px) 1152px, 100vw" />
              {project.isLive && (
                <span className="absolute top-4 left-4 flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-semibold shadow-sm"
                  style={{ background: 'rgba(209,250,229,0.95)', color: '#065f46', border: '1px solid rgba(167,243,208,0.8)' }}>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Live
                </span>
              )}
            </div>
          </div>
        ) : (
        <div className={`w-full relative overflow-hidden ${project.imageFit === 'contain' ? 'aspect-[21/7] bg-white' : 'h-64 sm:h-80 md:h-96 bg-gray-900'}`}>
          {project.images?.[0]?.src ? (
            <Image
              src={project.images[0].src}
              alt={project.title}
              fill
              className={project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}
              priority
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${accentBg} 0%, #f9fafb 100%)` }}>
              <span className="text-2xl font-bold text-center px-8"
                style={{ color: accent, opacity: 0.25 }}>{project.title}</span>
            </div>
          )}
          {project.imageFit !== 'contain' && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          )}
          {project.isLive && (
            <span className="absolute top-4 left-4 flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-semibold shadow-sm"
              style={{ background: 'rgba(209,250,229,0.95)', color: '#065f46', border: '1px solid rgba(167,243,208,0.8)' }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Live
            </span>
          )}
        </div>
        )}
      </motion.div>

      {/* Page body */}
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-10 py-10">

        {/* Title block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="mb-10"
        >
          <p className="font-mono text-[12.5px] uppercase tracking-[0.08em] text-faint mb-3">
            {[project.category ?? project.section, project.date].filter(Boolean).join(' · ')}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <h1 className="font-serif text-[46px] sm:text-[64px] md:text-[76px] leading-[0.98] tracking-[-0.02em] text-ink">
              {project.title}
            </h1>
            <ToolLogos project={project} size="lg" max={12} />
          </div>
        </motion.div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Main content — left */}
          <div className="flex-1 min-w-0 space-y-7">

            {/* Objective */}
            {project.objective && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.15 }}>
                <SectionCard title="Objective" icon={<Target className="h-5 w-5" />}>
                  <p className="text-[17px] text-ink-2 leading-[1.65]">{project.objective}</p>
                </SectionCard>
              </motion.div>
            )}

            {/* Key Insights */}
            {project.keyInsights?.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.2 }}>
                <SectionCard title="Key Insights" icon={<Lightbulb className="h-5 w-5" />}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.keyInsights.map((insight: any, i: number) => (
                      <div key={i}
                        className="flex items-start gap-3.5 rounded-2xl p-4 border border-ink/8 bg-gradient-to-b from-white to-card-grey">
                        <span className="text-2xl shrink-0 mt-0.5">{insight.icon}</span>
                        <div>
                          <p className="font-serif text-[22px] leading-tight text-ink mb-1">{insight.label}</p>
                          <p className="text-[14.5px] text-muted-ink leading-[1.6]">{insight.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              </motion.div>
            )}

            {/* About */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.25 }}>
              <SectionCard title="About" icon={<Layers className="h-5 w-5" />}>
                <p className="text-[16px] text-muted-ink leading-[1.7]">{project.description}</p>
              </SectionCard>
            </motion.div>

          </div>

          {/* Sidebar — right */}
          <div className="w-full lg:w-72 xl:w-80 shrink-0 space-y-5">

            {/* Tech & Tools */}
            {project.techStack?.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.3 }}>
                <SidebarCard title="Tech & Tools" icon={<Tag className="h-4.5 w-4.5" />}>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((t: string, i: number) => (
                      <span key={i}
                        className="text-[13px] rounded-full px-3 py-1.5 font-medium border border-ink/10 bg-card-grey/70 text-ink-2">
                        {t}
                      </span>
                    ))}
                  </div>
                </SidebarCard>
              </motion.div>
            )}

            {/* Links */}
            {links.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.35 }}>
                <SidebarCard title="Links" icon={<ExternalLink className="h-4.5 w-4.5" />}>
                  <div className="flex flex-col gap-2">
                    {links.map((l: any) => (
                      l.name === 'Deck' && hasDeck ? (
                        <button key={l.name}
                          onClick={() => document.getElementById('project-deck')?.scrollIntoView({ behavior: 'smooth' })}
                          className="flex items-center gap-2 text-[14px] font-semibold rounded-full px-4 py-2.5 text-left w-full bg-ink text-white hover:bg-ink-2 transition-colors">
                          <FileText className="h-4 w-4 shrink-0" />
                          {l.name}
                        </button>
                      ) : (
                        <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-2 text-[14px] font-semibold rounded-full px-4 py-2.5 border border-ink/12 bg-white text-ink-2 hover:bg-ink hover:text-white transition-colors">
                          <ExternalLink className="h-4 w-4 shrink-0" />
                          {l.name}
                        </a>
                      )
                    ))}
                  </div>
                </SidebarCard>
              </motion.div>
            )}

          </div>
        </div>

        {project.diagrams?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.4 }} className="mt-8">
            <SectionCard title={project.diagramsTitle ?? 'Architecture & Workflows'} icon={<Workflow className="h-5 w-5" />}>
              <div className="space-y-8">
                {project.diagrams.map((d: { src: string; alt: string; caption?: string }) => (
                  <figure key={d.src}>
                    <a href={d.src} target="_blank" rel="noopener noreferrer"
                      className="block rounded-2xl overflow-hidden ring-1 ring-ink/10 hover:shadow-[0_12px_40px_rgba(16,20,27,0.12)] transition-shadow">
                      <img src={d.src} alt={d.alt} className="w-full h-auto block" loading="lazy" />
                    </a>
                    {d.caption && <figcaption className="text-[14px] leading-[1.6] text-muted-ink mt-3">{d.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </SectionCard>
          </motion.div>
        )}

        {/* Deck — full width below columns */}
        {hasDeck && (
          <motion.div id="project-deck" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.4 }} className="mt-8">
            <div className="rounded-[24px] overflow-hidden border border-ink/8 bg-white">
              <div className="flex items-center justify-between px-6 py-4 border-b border-ink/8">
                <span className="font-serif text-[26px] leading-none text-ink">Project deck</span>
                <a href={project.embedUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-semibold rounded-full bg-ink text-white hover:bg-ink-2 transition-colors">
                  <ExternalLink className="h-3.5 w-3.5" />
                  Full screen
                </a>
              </div>
              <DeckViewer src={project.embedUrl} title={`${project.title} deck`} />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function SectionCard({ title, icon, children }: {
  title: string; icon: React.ReactNode; children: React.ReactNode
}) {
  return (
    <div className="rounded-[24px] bg-white border border-ink/8 overflow-hidden">
      <div className="flex items-center gap-2.5 px-6 sm:px-7 pt-6">
        <span className="text-faint [&_svg]:h-4 [&_svg]:w-4">{icon}</span>
        <h2 className="font-mono text-[12px] uppercase tracking-[0.1em] text-faint">{title}</h2>
      </div>
      <div className="px-6 sm:px-7 pt-4 pb-6 sm:pb-7">
        {children}
      </div>
    </div>
  );
}

function SidebarCard({ title, icon, children }: {
  title: string; icon: React.ReactNode; children: React.ReactNode
}) {
  return (
    <div className="rounded-[24px] bg-white border border-ink/8 overflow-hidden">
      <div className="flex items-center gap-2 px-5 pt-5">
        <span className="text-faint [&_svg]:h-3.5 [&_svg]:w-3.5">{icon}</span>
        <h3 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-faint">{title}</h3>
      </div>
      <div className="px-5 pt-3.5 pb-5">
        {children}
      </div>
    </div>
  );
}
