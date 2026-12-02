'use client';

import { motion } from 'framer-motion';
import { getConfig } from '@/lib/config-loader';
import SectionDivider from '@/components/SectionDivider';

const CATEGORIES = [
  { key: 'data_ai', label: 'Data & AI' },
  { key: 'pm_skills', label: 'PM Skills' },
  { key: 'product_tools', label: 'Product Tools' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'automation', label: 'Automation' },
  { key: 'vibe_coding', label: 'Vibe Coding' },
  { key: 'soft_skills', label: 'Soft Skills' },
];

export default function Skills() {
  const config = getConfig();
  const sections = CATEGORIES
    .map(c => ({ ...c, skills: (config.skills as any)[c.key] as string[] | undefined }))
    .filter(c => c.skills && c.skills.length > 0);

  return (
    <div className="w-full">
      <SectionDivider label="Skills" />
      <div className="max-w-[1072px] mx-auto">
        <h2 className="font-serif text-[44px] sm:text-[60px] leading-[1] tracking-[-0.02em] text-ink text-center mb-10 sm:mb-12">
          The <i>toolkit.</i>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sections.map((section, i) => (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: 0.03 * i }}
              className={`rounded-3xl border border-ink/8 bg-white p-6 sm:p-7 ${i === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <h3 className="font-serif text-[28px] leading-none text-ink">{section.label}</h3>
                <span className="font-mono text-[11.5px] text-faint tabular-nums">{String(section.skills!.length).padStart(2, '0')}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {section.skills!.map(skill => (
                  <span key={skill}
                    className="text-[13.5px] font-medium px-3 py-1.5 rounded-full border border-ink/10 bg-card-grey/70 text-ink-2">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
