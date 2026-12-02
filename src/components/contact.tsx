'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Send } from 'lucide-react';
import { contactInfo, getConfig, resumeDetails } from '@/lib/config-loader';
import SectionDivider from '@/components/SectionDivider';

const urlOf = (name: string) => contactInfo.socials.find(s => s.name === name)?.url;

export function Contact() {
  const personal = getConfig().personal as any;
  const bookACallUrl = personal.bookACall as string | undefined;
  const phone = contactInfo.socials.find(s => s.url.startsWith('tel:'));
  const linkedin = urlOf('LinkedIn');
  const github = urlOf('GitHub');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.open(`mailto:${contactInfo.email}?subject=${subject}&body=${body}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const input = 'w-full rounded-2xl border border-ink/12 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-faint focus:outline-none focus:border-ink/40 transition-colors';

  return (
    <div className="w-full">
      <SectionDivider label="About & Contact" />
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-12 lg:gap-16 items-center">

        {/* The desk: one paper object per channel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-full max-w-[520px] aspect-[1/1.02] sm:aspect-[1.1/1]"
        >
          <a href={`mailto:${contactInfo.email}`}
            className="absolute left-[2%] top-[6%] w-[64%] aspect-[1.55/1] rounded-[6px] bg-cream border border-sand shadow-[0_18px_40px_rgba(42,38,34,0.18)] -rotate-[5deg] hover:-rotate-[2deg] hover:-translate-y-1 transition-transform p-4 sm:p-5 flex flex-col gap-2 text-warm-ink">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-warm-ink/60">Write to me</span>
            <span className="font-serif italic text-[15px] sm:text-[19px] leading-tight break-all max-w-[92%]">{contactInfo.email}</span>
            <span aria-hidden className="absolute -right-4 -bottom-4 h-14 w-14 rounded-full bg-wax shadow-[inset_0_-3px_6px_rgba(0,0,0,0.25),0_4px_10px_rgba(194,65,45,0.4)] grid place-items-center font-serif text-[22px] text-white/90">A</span>
          </a>

          {linkedin && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer"
              className="absolute right-[3%] top-[2%] w-[30%] aspect-[0.82/1] bg-white p-1.5 rotate-[7deg] hover:rotate-[3deg] hover:-translate-y-1 transition-transform shadow-[0_12px_28px_rgba(16,20,27,0.18)] outline-[3px] outline-dotted outline-white -outline-offset-[2px]">
              <span className="h-full w-full bg-[#0a66c2] flex flex-col justify-between p-2.5 text-white">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/70">Postage · in</span>
                <span className="font-serif text-[22px] sm:text-[26px] leading-none">LinkedIn</span>
              </span>
            </a>
          )}

          <a href={resumeDetails.downloadUrl} target="_blank" rel="noopener noreferrer"
            className="absolute left-[30%] top-[40%] w-[46%] aspect-[0.78/1] rounded-[4px] bg-paper border border-sand shadow-[0_22px_50px_rgba(42,38,34,0.22)] rotate-[3deg] hover:rotate-0 hover:-translate-y-1.5 transition-transform p-4 sm:p-5 flex flex-col gap-2 text-warm-ink">
            <span aria-hidden className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-16 bg-gold/70 rotate-[-3deg]" />
            <span className="font-serif text-[24px] sm:text-[28px] leading-none">{contactInfo.name}</span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-warm-ink/60">Product Manager · CV</span>
            <span aria-hidden className="mt-2 flex flex-col gap-1.5">
              {[92, 78, 85, 60, 88, 70, 80].map((w, i) => (
                <span key={i} className="h-1.5 rounded-full bg-sand/80" style={{ width: `${w}%` }} />
              ))}
            </span>
            <span className="mt-auto font-mono text-[10px] uppercase tracking-[0.14em] text-wax">Pull out the CV ↗</span>
          </a>

          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer"
              className="absolute left-[0%] bottom-[6%] w-[40%] rounded-[6px] bg-ink text-white rotate-[-8deg] hover:-rotate-[4deg] hover:-translate-y-1 transition-transform shadow-[0_14px_30px_rgba(16,20,27,0.3)] p-4 flex flex-col gap-1 border-l-[6px] border-dashed border-l-white/20">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/50">Admit one · code</span>
              <span className="font-serif text-[22px] leading-none">GitHub ↗</span>
            </a>
          )}

          {phone && (
            <a href={phone.url}
              className="absolute right-[2%] bottom-[16%] w-[34%] rounded-[4px] bg-white border border-ink/10 rotate-[-4deg] hover:rotate-0 hover:-translate-y-1 transition-transform shadow-[0_12px_28px_rgba(16,20,27,0.15)] p-3.5 flex flex-col gap-1 text-warm-ink">
              <span className="font-serif text-[20px] leading-none">{contactInfo.name.split(' ')[0]}</span>
              <span className="font-mono text-[10.5px] text-warm-ink/70">{phone.name}</span>
            </a>
          )}

          {bookACallUrl && (
            <a href={bookACallUrl} target="_blank" rel="noopener noreferrer"
              className="absolute right-[24%] bottom-[0%] h-[22%] aspect-square rounded-full bg-gold text-[#3b2a06] grid place-items-center text-center rotate-[10deg] hover:rotate-0 transition-transform shadow-[inset_0_-4px_8px_rgba(59,42,6,0.25),0_8px_20px_rgba(59,42,6,0.25)] ring-4 ring-gold/40">
              <span className="font-serif italic text-[15px] sm:text-[17px] leading-[1]">book<br />a call</span>
            </a>
          )}
        </motion.div>

        {/* Copy + form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <h2 className="font-serif text-[64px] sm:text-[84px] leading-[0.92] tracking-[-0.02em] text-ink">
            let&apos;s <i>talk</i>
          </h2>
          <p className="text-[16px] leading-[1.6] text-muted-ink mt-4 max-w-[440px]">
            Hiring for AI or 0→1 product? Everything you need is on this desk: write to me, pull out the CV, or pick a card to reach me. I reply to every thoughtful note.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-2.5 max-w-[480px]">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input type="text" placeholder="Your name" value={name} onChange={e => setName(e.target.value)} required className={input} />
              <input type="email" placeholder="Your email" value={email} onChange={e => setEmail(e.target.value)} required className={input} />
            </div>
            <textarea placeholder="What are you building, or what would you like to ask?" value={message}
              onChange={e => setMessage(e.target.value)} required rows={3} className={`${input} resize-none`} />
            <div className="flex flex-wrap gap-2 pt-1">
              <button type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-5 py-2.5 text-[13.5px] font-semibold hover:bg-ink-2 transition-colors">
                {sent ? 'Opening mail client…' : <><Send className="h-3.5 w-3.5" /> Send message</>}
              </button>
              <a href={resumeDetails.downloadUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-ink/12 px-5 py-2.5 text-[13.5px] font-semibold text-ink-2 hover:bg-ink/5 transition-colors">
                Download resume <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </form>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12.5px] text-muted-ink">
            {contactInfo.socials.filter(s => !s.url.startsWith('tel:')).map(s => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-ink transition-colors">
                {s.name} <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;
