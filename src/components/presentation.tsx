'use client';

import { motion } from 'framer-motion';
import { MapPin, Sparkles, Rocket, Users, LineChart } from 'lucide-react';
import { profileInfo } from '@/lib/config-loader';
import Image from 'next/image';
import SectionDivider from '@/components/SectionDivider';

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/adamya-varshney15/' },
  { name: 'GitHub', href: 'https://github.com/Adamya-Varshney' },
  { name: 'Kaggle', href: 'https://www.kaggle.com/adam23082july' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' as const, delay },
});

const stats = [
  { value: '3.5+', label: 'Years in product' },
  { value: '₹100Cr+', label: 'Monthly revenue owned' },
  { value: '17%', label: 'Retention lift' },
  { value: '3000+', label: 'Sellers onboarded' },
];

const highlights = [
  { icon: Sparkles, grad: 'from-[#a78bfa] via-[#8b5cf6] to-[#ec4899]', glow: 'rgba(168,85,247,0.35)', eyebrow: '01 · AI', title: 'AI & Agentic Products', desc: 'End-to-end RAG pipelines, multi-agent orchestration, and AI-driven CRMs.' },
  { icon: Rocket, grad: 'from-[#fdba74] via-[#f97316] to-[#ef4444]', glow: 'rgba(249,115,22,0.35)', eyebrow: '02 · Build', title: '0-to-N Builder', desc: 'Full product lifecycles from MVP to market expansion for B2B & D2C.' },
  { icon: Users, grad: 'from-[#67e8f9] via-[#3b82f6] to-[#6366f1]', glow: 'rgba(59,130,246,0.35)', eyebrow: '03 · Lead', title: 'Cross-functional Lead', desc: 'Quantifiable impact with a customer-first, data-first mindset.' },
  { icon: LineChart, grad: 'from-[#bef264] via-[#22c55e] to-[#0d9488]', glow: 'rgba(34,197,94,0.35)', eyebrow: '04 · Grow', title: 'GTM & Analytics', desc: 'GTM strategy and marketing analytics driving measurable growth.' },
];

const timeline = [
  { role: 'Assistant Product Manager', org: 'IndiaMART InterMESH', period: 'Jun 2025 — Present', current: true },
  { role: 'Product Management Intern, AIMERS Platform', org: 'Escafate', period: 'Nov 2023 — Feb 2024', current: false },
  { role: 'Product Content Development', org: 'CL Educate Ltd', period: 'Jun 2022 — Apr 2023', current: false },
  { role: 'Product & Content Strategy Associate', org: 'Unacademy', period: 'Feb 2021 — May 2022', current: false },
];

export function Presentation() {
  const profile = profileInfo;
  const firstName = profile.name.split(' ')[0];

  return (
    <div className="w-full flex flex-col">
      {/* Hero */}
      <motion.div {...fade(0)} className="relative flex flex-col items-center text-center gap-6 pt-[150px] sm:pt-[200px] pb-16 sm:pb-24 px-2">
        <div className="pointer-events-none absolute inset-x-0 top-[180px] h-64 -z-10">
          <div className="blob absolute left-[18%] top-10 h-40 w-40 rounded-full bg-[#ffb48a]/35 blur-3xl" />
          <div className="blob absolute right-[20%] top-0 h-44 w-44 rounded-full bg-[#9fb7ff]/35 blur-3xl" style={{ animationDelay: '-6s' }} />
          <div className="blob absolute left-[46%] top-24 h-36 w-36 rounded-full bg-[#b7f0cf]/40 blur-3xl" style={{ animationDelay: '-10s' }} />
        </div>

        <h1 className="font-serif text-[52px] leading-[0.95] sm:text-[80px] tracking-[-0.02em] text-ink flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
          <span>Hi, I&apos;m {firstName}.</span>
          <span className="inline-block h-14 w-14 sm:h-[72px] sm:w-[72px] rounded-[18px] sm:rounded-[22px] overflow-hidden rotate-[6deg] shadow-[0_10px_30px_rgba(16,20,27,0.18)] ring-2 ring-white">
            <Image src="/profile.png" alt={profile.name} width={72} height={72} priority className="object-cover object-[center_top_-5%] h-full w-full" />
          </span>
        </h1>

        <p className="max-w-[680px] text-[17px] sm:text-[19px] leading-[1.6] text-muted-ink">
          3.5+ years shipping <b className="font-semibold text-ink-2">0-to-N products</b> across B2B &amp; D2C, from{' '}
          <b className="font-semibold text-ink-2">seller growth at IndiaMART</b> to{' '}
          <b className="font-semibold text-ink-2">AI-native CRMs</b>,{' '}
          <b className="font-semibold text-ink-2">RAG pipelines</b> and{' '}
          <b className="font-semibold text-ink-2">agentic workflows</b>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[12.5px] text-muted-ink">
          <span className="flex items-center gap-1.5 rounded-full bg-white/80 border border-ink/10 px-3 py-1.5">
            <MapPin className="h-3.5 w-3.5" />{profile.location}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/80 border border-ink/10 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Open to senior PM roles in AI
          </span>
          {socials.map(s => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
              className="rounded-full bg-white/80 border border-ink/10 px-3 py-1.5 text-ink-2 hover:bg-ink hover:text-white transition-colors">
              {s.name} ↗
            </a>
          ))}
        </div>
      </motion.div>

      {/* Numbers */}
      <motion.div {...fade(0.08)} className="w-full max-w-[1072px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 mb-20 sm:mb-28">
        {stats.map(s => (
          <div key={s.label} className="rounded-3xl bg-white border border-ink/8 px-5 py-6 shadow-[0_1px_2px_rgba(16,20,27,0.04)]">
            <div className="font-serif text-[40px] sm:text-[48px] leading-none tracking-[-0.02em] text-ink">{s.value}</div>
            <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint mt-3">{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* What I do */}
      <SectionDivider label="What I do" />
      <motion.div {...fade(0.12)} className="w-full max-w-[1072px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-x-10 mb-20 sm:mb-28 pt-4">
        {highlights.map((h, i) => {
          const Icon = h.icon;
          return (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.08 }}
              className="group flex flex-col items-center text-center"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
                whileHover={{ scale: 1.08, rotate: i % 2 ? 4 : -4 }}
                className="relative"
              >
                <span aria-hidden className="absolute inset-x-2 -bottom-3 h-6 rounded-full blur-xl" style={{ background: h.glow }} />
                <span className={`relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-[30%] bg-gradient-to-br ${h.grad} shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_24px_-8px_rgba(16,20,27,0.35)] overflow-hidden`}>
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/40 to-transparent" />
                  <span aria-hidden className="absolute -right-4 -top-4 h-12 w-12 rounded-full bg-white/25 blur-md transition-transform duration-500 group-hover:translate-x-[-40px] group-hover:translate-y-[40px]" />
                  <Icon className="relative h-10 w-10 sm:h-12 sm:w-12 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]" strokeWidth={1.8} />
                </span>
              </motion.div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-faint mt-7">{h.eyebrow}</p>
              <h3 className="font-serif text-[24px] sm:text-[28px] leading-[1.08] tracking-[-0.01em] text-ink mt-1.5">{h.title}</h3>
              <p className="text-[14px] leading-[1.6] text-muted-ink mt-2 max-w-[240px]">{h.desc}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Experience */}
      <SectionDivider label="Experience" />
      <motion.div {...fade(0.16)} className="w-full max-w-[1072px] mx-auto rounded-3xl border border-ink/8 bg-white overflow-hidden">
        {timeline.map((t, i) => (
          <div key={i} className={`grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-1 sm:gap-6 px-6 sm:px-8 py-5 sm:py-6 ${i ? 'border-t border-ink/6' : ''}`}>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="font-serif text-[24px] sm:text-[28px] leading-tight text-ink">{t.role}</h3>
                {t.current && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full bg-ink text-white px-2.5 py-0.5">Now</span>
                )}
              </div>
              <p className="text-[15px] text-muted-ink mt-1">{t.org}</p>
            </div>
            <span className="font-mono text-[12.5px] text-faint tabular-nums sm:pt-2.5">{t.period}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default Presentation;
