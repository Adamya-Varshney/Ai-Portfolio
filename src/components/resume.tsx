'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { resumeDetails } from '@/lib/config-loader';
import SectionDivider from '@/components/SectionDivider';

export function Resume() {
  return (
    <div className="w-full">
      <SectionDivider label="Resume" />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.4 }}
        className="max-w-[1072px] mx-auto rounded-[28px] border border-ink/8 bg-gradient-to-b from-white to-card-grey overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 p-6 sm:p-8">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-faint">
              {resumeDetails.fileType} · Updated {resumeDetails.lastUpdated}
              {resumeDetails.fileSize ? ` · ${resumeDetails.fileSize}` : ''}
            </p>
            <h2 className="font-serif text-[38px] sm:text-[48px] leading-[1] tracking-[-0.01em] text-ink mt-2">{resumeDetails.title}</h2>
            <p className="text-[15px] text-muted-ink mt-2 max-w-[520px]">{resumeDetails.description}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <a href={resumeDetails.downloadUrl} target="_blank" rel="noopener noreferrer" download
              className="inline-flex items-center gap-1.5 rounded-full bg-ink text-white px-5 py-2.5 text-[13.5px] font-semibold hover:bg-ink-2 transition-colors">
              Download resume <ArrowDown className="h-3.5 w-3.5" />
            </a>
            <a href={resumeDetails.downloadUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-ink/12 text-ink-2 px-4 py-2.5 text-[13.5px] font-semibold hover:bg-ink/5 transition-colors">
              Open <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
        <div className="px-4 sm:px-8">
          <div className="rounded-t-[18px] overflow-hidden ring-1 ring-ink/10 shadow-[0_12px_40px_rgba(16,20,27,0.12)] bg-paper h-[380px] sm:h-[560px] md:h-[680px]">
            <iframe src={resumeDetails.downloadUrl} width="100%" height="100%" className="border-0" title="Resume preview" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Resume;
