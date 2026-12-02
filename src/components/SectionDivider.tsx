export default function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 w-full max-w-[1072px] mx-auto mb-10 sm:mb-12">
      <span className="h-px flex-1 bg-ink/10" />
      <span className="font-mono text-[12.5px] sm:text-[13px] uppercase tracking-[0.18em] text-ink-2 bg-white border border-ink/12 rounded-full px-4 py-1.5 shadow-[0_1px_2px_rgba(16,20,27,0.04)]">
        {label}
      </span>
      <span className="h-px flex-1 bg-ink/10" />
    </div>
  );
}
