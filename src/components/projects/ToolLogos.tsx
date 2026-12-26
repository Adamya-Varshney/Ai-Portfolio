'use client';
import { motion } from 'framer-motion';
import {
  siNextdotjs, siFigma, siLangchain, siLanggraph, siClaude, siModelcontextprotocol, siFastapi,
  siSupabase, siPostgresql, siVercel, siRailway, siGooglesheets, siGoogleappsscript, siTypescript,
  siOllama, siX, siReddit, siZod, siNetlify, siVitest, siScikitlearn, siN8n, siHuggingface, siMeta,
  siGooglecolab, siGithub, siStrava,
} from 'simple-icons';

type Tool = { name: string; hex: string; path?: string; mono?: string; bg?: string; svg?: 'lovable' | 'antigravity' };

function CustomGlyph({ kind, className }: { kind: 'lovable' | 'antigravity'; className: string }) {
  if (kind === 'lovable') {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="tl-lovable" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF8A3D" />
            <stop offset="0.45" stopColor="#FF3D77" />
            <stop offset="0.75" stopColor="#C04BF2" />
            <stop offset="1" stopColor="#4C6BFF" />
          </linearGradient>
        </defs>
        <path fill="url(#tl-lovable)" d="M12 21.2c-.3 0-.6-.1-.8-.3C6.1 16.6 2.5 13.4 2.5 9.1 2.5 5.9 5 3.4 8.1 3.4c1.6 0 3 .7 3.9 1.9.9-1.2 2.3-1.9 3.9-1.9 3.1 0 5.6 2.5 5.6 5.7 0 4.3-3.6 7.5-8.7 11.8-.2.2-.5.3-.8.3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="tl-antigravity" gradientUnits="userSpaceOnUse" cx="14" cy="3" r="13">
          <stop offset="0" stopColor="#EA4335" />
          <stop offset="0.22" stopColor="#FBBC05" />
          <stop offset="0.42" stopColor="#34A853" />
          <stop offset="0.68" stopColor="#4285F4" />
          <stop offset="1" stopColor="#3B82F6" />
        </radialGradient>
      </defs>
      <path fill="url(#tl-antigravity)" d="M2.3 21.4C5.2 16.8 7.4 3 12 3s6.8 13.8 9.7 18.4c-.9 1.1-3 .9-4-.6C15.8 17.4 14.2 13.6 12 13.6S8.2 17.4 6.3 20.8c-1 1.5-3.1 1.7-4 .6z" />
    </svg>
  );
}

const icon = (s: { title: string; hex: string; path: string }, name = s.title): Tool => ({ name, hex: `#${s.hex}`, path: s.path });
// Brands without a simple-icons glyph get a lettered badge in their brand colour.
const badge = (name: string, hex: string, mono: string): Tool => ({ name, hex, mono });

const TOOLS = {
  next: icon(siNextdotjs, 'Next.js'),
  figma: icon(siFigma),
  langchain: icon(siLangchain),
  langgraph: icon(siLanggraph),
  claude: icon(siClaude),
  mcp: icon(siModelcontextprotocol, 'MCP'),
  fastapi: icon(siFastapi),
  supabase: icon(siSupabase),
  postgres: icon(siPostgresql, 'pgvector / Postgres'),
  vercel: icon(siVercel),
  railway: icon(siRailway),
  sheets: icon(siGooglesheets, 'Google Sheets'),
  appsscript: icon(siGoogleappsscript, 'Google Apps Script'),
  ts: icon(siTypescript),
  ollama: icon(siOllama),
  x: icon(siX, 'X API'),
  reddit: icon(siReddit, 'Reddit API'),
  zod: icon(siZod),
  netlify: { ...icon(siNetlify), hex: '#00C7B7' },
  vitest: icon(siVitest),
  sklearn: icon(siScikitlearn, 'scikit-learn'),
  n8n: icon(siN8n, 'n8n'),
  hf: icon(siHuggingface, 'Hugging Face'),
  llama: icon(siMeta, 'Llama (Meta)'),
  colab: icon(siGooglecolab, 'Google Colab'),
  github: icon(siGithub, 'GitHub'),
  openai: badge('OpenAI', '#10141b', 'AI'),
  lovable: { name: 'Lovable', hex: '#ff3d77', svg: 'lovable' },
  antigravity: { name: 'Antigravity', hex: '#4285F4', svg: 'antigravity' },
  canva: badge('Canva', '#00c4cc', 'C'),
  strava: icon(siStrava),
  zomato: { name: 'Zomato', hex: '#ffffff', bg: '#E23744', mono: 'z' },
  linkedin: { name: 'LinkedIn', hex: '#ffffff', bg: '#0A66C2', mono: 'in' },
  rapido: { name: 'Rapido', hex: '#111111', bg: '#F9C933', mono: 'R' },
  matiks: { name: 'Matiks', hex: '#C6F432', bg: '#111111', mono: 'M' },
} satisfies Record<string, Tool>;
type Key = keyof typeof TOOLS;

const STACK_RULES: [RegExp, Key][] = [
  [/next\.?js/i, 'next'], [/figma/i, 'figma'], [/langgraph/i, 'langgraph'], [/langchain/i, 'langchain'],
  [/claude/i, 'claude'], [/^mcp$/i, 'mcp'], [/fastapi/i, 'fastapi'], [/supabase/i, 'supabase'],
  [/pgvector/i, 'postgres'], [/vercel/i, 'vercel'], [/railway/i, 'railway'], [/google sheets/i, 'sheets'],
  [/apps script/i, 'appsscript'], [/typescript/i, 'ts'], [/ollama/i, 'ollama'], [/^x api$/i, 'x'],
  [/reddit/i, 'reddit'], [/^zod$/i, 'zod'], [/netlify/i, 'netlify'], [/vitest/i, 'vitest'],
  [/scikit/i, 'sklearn'], [/n8n/i, 'n8n'], [/hugging ?face/i, 'hf'], [/^llama/i, 'llama'],
  [/^gpt|chatgpt|openai/i, 'openai'], [/lovable/i, 'lovable'], [/antigravity/i, 'antigravity'],
];
const HOST_RULES: [RegExp, Key][] = [
  [/vercel\.app/, 'vercel'], [/netlify\.app/, 'netlify'], [/lovable\.app/, 'lovable'], [/claude\.ai/, 'claude'],
  [/canva\./, 'canva'], [/colab\.research/, 'colab'], [/github\.com/, 'github'],
];

// Case studies lead with the logo of the product they study, and drop Claude
// (it only hosts the prototype artifacts, which is noise next to the brand).
const CASE_BRANDS: [RegExp, Key][] = [
  [/^linkedin/i, 'linkedin'], [/^strava/i, 'strava'], [/^matiks/i, 'matiks'],
  [/^rapido/i, 'rapido'], [/^zomato/i, 'zomato'], [/^openai/i, 'openai'],
];

export function toolsFor(project: any): Tool[] {
  const keys = new Set<Key>();
  const isCase = project.section === 'Product Case Studies';
  if (isCase) for (const [re, k] of CASE_BRANDS) if (re.test(project.title)) keys.add(k);
  for (const t of project.techStack ?? []) for (const [re, k] of STACK_RULES) if (re.test(t)) keys.add(k);
  for (const l of project.links ?? []) for (const [re, k] of HOST_RULES) if (re.test(l.url)) keys.add(k);
  if (isCase) keys.delete('claude');
  return [...keys].map((k) => TOOLS[k]);
}

export default function ToolLogos({ project, size = 'sm', max = 7 }: { project: any; size?: 'sm' | 'lg'; max?: number }) {
  const tools = toolsFor(project);
  if (!tools.length) return null;
  const shown = tools.slice(0, max);
  const extra = tools.length - shown.length;
  const box = size === 'lg' ? 'h-11 w-11' : 'h-8 w-8';
  const glyph = size === 'lg' ? 'h-[22px] w-[22px]' : 'h-4 w-4';

  return (
    <motion.ul
      className="flex flex-wrap items-center gap-1.5"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
      aria-label="Tools used"
    >
      {shown.map((t, i) => (
        <motion.li
          key={t.name}
          variants={{ hidden: { opacity: 0, y: 8, scale: 0.6 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 22 } } }}
          whileHover={{ y: -4, rotate: i % 2 ? 6 : -6, scale: 1.12 }}
          style={t.bg ? { background: t.bg, borderColor: t.bg } : undefined}
          className={`group/tool relative grid place-items-center ${box} rounded-xl bg-white border border-ink/10 shadow-[0_1px_2px_rgba(16,20,27,0.06)] cursor-default`}
        >
          {t.svg ? (
            <CustomGlyph kind={t.svg} className={glyph} />
          ) : t.path ? (
            <svg viewBox="0 0 24 24" className={glyph} fill={t.hex} aria-hidden="true">
              <path d={t.path} />
            </svg>
          ) : (
            <span className="font-sans font-bold leading-none" style={{ color: t.hex, fontSize: size === 'lg' ? 15 : 11 }}>{t.mono}</span>
          )}
          <span className="sr-only">{t.name}</span>
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 font-mono text-[10.5px] text-white opacity-0 translate-y-1 transition-all group-hover/tool:opacity-100 group-hover/tool:translate-y-0 z-10">
            {t.name}
          </span>
        </motion.li>
      ))}
      {extra > 0 && (
        <motion.li variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          className={`grid place-items-center ${box} rounded-xl border border-dashed border-ink/15 font-mono text-[11px] text-faint`}>
          +{extra}
        </motion.li>
      )}
    </motion.ul>
  );
}
