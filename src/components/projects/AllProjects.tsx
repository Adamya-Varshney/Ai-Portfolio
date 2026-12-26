'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { getConfig } from '@/lib/config-loader';
import { toSlug } from '@/lib/project-slug';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import ToolLogos from './ToolLogos';

const config = getConfig();
const ALL_PROJECTS = config.projects as any[];

const TABS = [
  { id: 'product', label: 'AI Enabled Product Management', section: 'Product & Tech Projects', color: '#2563eb' },
  { id: 'cases', label: 'Product Case Studies', section: 'Product Case Studies', color: '#ea580c' },
  { id: 'strategy', label: 'Business Strategy & GTM', section: 'Business Strategy & GTM Projects', color: '#dc2626' },
  { id: 'case', label: 'CX & Product Management', section: 'Case Competitions', color: '#16a34a' },
];

function ProjectCard({ project, wide }: { project: any; wide: boolean }) {
  const router = useRouter();
  const hasImage = !!project.images?.[0]?.src;
  const href = `/projects/${toSlug(project.title)}`;
  const contain = project.imageFit === 'contain';

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    router.push(href);
  };

  const meta = [project.category, project.date].filter(Boolean).join(' · ');

  const image = hasImage && (
    <div className={`relative aspect-[16/9] overflow-hidden ring-1 ring-ink/10 shadow-[0_12px_40px_rgba(16,20,27,0.14)] ${contain ? 'bg-white' : 'bg-gray-950'} ${
      wide ? 'rounded-t-[18px] sm:rounded-tr-none sm:rounded-bl-none' : 'rounded-t-[18px]'
    }`}>
      <Image
        src={project.images[0].src}
        alt={project.images[0].alt ?? project.title}
        fill
        sizes={wide ? '(min-width: 1024px) 560px, 100vw' : '(min-width: 768px) 500px, 100vw'}
        className={`${contain ? 'object-contain' : 'object-cover'} transition-transform duration-700 group-hover:scale-[1.025]`}
      />
    </div>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      onClick={handleCardClick}
      className={`group relative overflow-hidden rounded-[28px] border border-ink/8 bg-gradient-to-b from-white to-card-grey cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(16,20,27,0.10)] ${
        wide ? 'md:col-span-2 grid grid-cols-1 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:items-end' : 'flex flex-col'
      }`}
    >
      <div className="dot-texture pointer-events-none absolute right-0 top-0 h-48 w-64 opacity-70 [mask-image:radial-gradient(circle_at_top_right,#000,transparent_70%)]" />

      <div className={`relative flex flex-col gap-3 p-6 sm:p-8 ${wide ? 'sm:self-stretch sm:justify-between' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-faint truncate">{meta}</span>
          {project.isLive && (
            <span className="shrink-0 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-emerald-700 bg-emerald-50 border border-emerald-200/70 rounded-full px-2.5 py-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Live
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <h3 className="font-serif text-[32px] sm:text-[38px] leading-[1.04] tracking-[-0.01em] text-ink">
            {project.title}
          </h3>
          <ToolLogos project={project} />
        </div>
        <p className="fade-out-text text-[15px] leading-[1.6] text-muted-ink line-clamp-3 max-w-[520px]">
          {project.description}
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link href={href}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-ink/12 px-4 py-2 text-[13px] font-semibold text-ink-2 shadow-[0_1px_2px_rgba(16,20,27,0.05)] group-hover:bg-ink group-hover:text-white group-hover:border-ink transition-colors">
            Read case study <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {project.links?.filter((l: any) => /^https?:/.test(l.url)).slice(0, 2).map((link: any) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-muted-ink hover:text-ink transition-colors">
              {link.name} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>

      {image && (
        <div className={`relative ${wide ? 'px-6 sm:px-0 sm:pt-8' : 'px-6 sm:px-8 mt-auto'}`}>
          {image}
        </div>
      )}
    </motion.article>
  );
}

export default function AllProjects() {
  const [activeTab, setActiveTab] = useState('product');
  const activeSection = TABS.find(t => t.id === activeTab)!.section;
  const projects = ALL_PROJECTS.filter(p => (p.section ?? 'Product & Tech Projects') === activeSection);
  const countFor = (section: string) => ALL_PROJECTS.filter(p => (p.section ?? 'Product & Tech Projects') === section).length;

  return (
    <div className="w-full max-w-[1072px] mx-auto flex flex-col gap-6">
      <div className="flex justify-center">
        <div role="tablist" aria-label="Project categories"
          className="glass rounded-[18px] p-1 flex gap-1 max-w-full overflow-x-auto scrollbar-none">
          {TABS.map(tab => {
            const on = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 flex items-center gap-1.5 rounded-[13px] px-4 py-2 text-[14px] font-medium transition-colors ${
                  on ? 'bg-ink text-white' : 'text-ink-2 hover:bg-ink/5'
                }`}
              >
                {tab.label}
                <sup className={`font-mono text-[10.5px] ${on ? 'text-white/60' : 'text-faint'}`}>{countFor(tab.section)}</sup>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} wide={i % 3 === 0} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
