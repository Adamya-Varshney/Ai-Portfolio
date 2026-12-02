'use client';

import { motion } from 'framer-motion';
import { getConfig } from '@/lib/config-loader';
import SectionDivider from '@/components/SectionDivider';

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.4, delay },
});

export default function Education() {
  const { education } = getConfig();
  const degrees = [
    { ...education.current, score: `CGPA ${education.current.cgpa}`, latest: true },
    ...(education.previous
      ? [{ ...education.previous, score: education.previous.percentage ? `Score ${education.previous.percentage}` : '', latest: false }]
      : []),
  ];

  return (
    <div className="w-full">
      <SectionDivider label="Education" />
      <div className="max-w-[1072px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {degrees.map((d: any, i) => (
            <motion.div key={d.degree} {...reveal(0.05 * i)}
              className="relative overflow-hidden rounded-3xl border border-ink/8 bg-gradient-to-b from-white to-card-grey p-6 sm:p-8">
              <div className="dot-texture pointer-events-none absolute -right-4 -bottom-4 h-32 w-44 opacity-70 [mask-image:radial-gradient(circle_at_bottom_right,#000,transparent_70%)]" />
              <div className="relative flex items-center justify-between gap-3">
                <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-faint">{d.duration}</span>
                {d.latest && (
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] rounded-full bg-ink text-white px-2.5 py-0.5">Latest</span>
                )}
              </div>
              <h3 className="relative font-serif text-[30px] sm:text-[34px] leading-[1.05] text-ink mt-4">{d.degree}</h3>
              <p className="relative text-[15px] text-muted-ink mt-2">{d.institution}</p>
              {d.score && <p className="relative font-mono text-[12.5px] text-ink-2 mt-5">{d.score}</p>}
            </motion.div>
          ))}
        </div>

        {education.achievements?.length > 0 && (
          <motion.div {...reveal(0.1)} className="mt-4 rounded-3xl border border-ink/8 bg-white p-6 sm:p-8">
            <h3 className="font-serif text-[28px] leading-none text-ink mb-5">Academic achievements</h3>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {education.achievements.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-[15px] leading-[1.55] text-muted-ink">
                  <span className="font-mono text-[12px] text-faint pt-1 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </div>
    </div>
  );
}
