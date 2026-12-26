'use client';
import { motion } from 'framer-motion';
import {
  siNextdotjs, siFigma, siLangchain, siLanggraph, siClaude, siModelcontextprotocol, siFastapi,
  siSupabase, siPostgresql, siVercel, siRailway, siGooglesheets, siGoogleappsscript, siTypescript,
  siOllama, siX, siReddit, siZod, siNetlify, siVitest, siScikitlearn, siN8n, siHuggingface, siMeta,
  siGooglecolab, siGithub,
} from 'simple-icons';

type Tool = { name: string; hex: string; path?: string; mono?: string };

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
  netlify: icon(siNetlify),
  vitest: icon(siVitest),
  sklearn: icon(siScikitlearn, 'scikit-learn'),
  n8n: icon(siN8n, 'n8n'),
  hf: icon(siHuggingface, 'Hugging Face'),
  llama: icon(siMeta, 'Llama (Meta)'),
  colab: icon(siGooglecolab, 'Google Colab'),
  github: icon(siGithub, 'GitHub'),
  openai: badge('OpenAI', '#10141b', 'AI'),
  lovable: badge('Lovable', '#ff4f6d', 'L'),
  canva: badge('Canva', '#00c4cc', 'C'),
} satisfies Record<string, Tool>;
type Key = keyof typeof TOOLS;

const STACK_RULES: [RegExp, Key][] = [
  [/next\.?js/i, 'next'], [/figma/i, 'figma'], [/langgraph/i, 'langgraph'], [/langchain/i, 'langchain'],
  [/claude/i, 'claude'], [/^mcp$/i, 'mcp'], [/fastapi/i, 'fastapi'], [/supabase/i, 'supabase'],
  [/pgvector/i, 'postgres'], [/vercel/i, 'vercel'], [/railway/i, 'railway'], [/google sheets/i, 'sheets'],
  [/apps script/i, 'appsscript'], [/typescript/i, 'ts'], [/ollama/i, 'ollama'], [/^x api$/i, 'x'],
  [/reddit/i, 'reddit'], [/^zod$/i, 'zod'], [/netlify/i, 'netlify'], [/vitest/i, 'vitest'],
  [/scikit/i, 'sklearn'], [/n8n/i, 'n8n'], [/hugging ?face/i, 'hf'], [/^llama/i, 'llama'],
  [/^gpt|chatgpt|openai/i, 'openai'], [/lovable/i, 'lovable'],
];
const HOST_RULES: [RegExp, Key][] = [
  [/vercel\.app/, 'vercel'], [/netlify\.app/, 'netlify'], [/lovable\.app/, 'lovable'], [/claude\.ai/, 'claude'],
  [/canva\./, 'canva'], [/colab\.research/, 'colab'], [/github\.com/, 'github'],
];

export function toolsFor(project: any): Tool[] {
  const keys = new Set<Key>();
  for (const t of project.techStack ?? []) for (const [re, k] of STACK_RULES) if (re.test(t)) keys.add(k);
  for (const l of project.links ?? []) for (const [re, k] of HOST_RULES) if (re.test(l.url)) keys.add(k);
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
          className={`group/tool relative grid place-items-center ${box} rounded-xl bg-white border border-ink/10 shadow-[0_1px_2px_rgba(16,20,27,0.06)] cursor-default`}
        >
          {t.path ? (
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
