'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';

// Renders the PDF with pdf.js onto a canvas so decks display on browsers without a built-in PDF viewer (mobile, in-app webviews).
export default function DeckViewer({ src, title }: { src: string; title: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [width, setWidth] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let task: PDFDocumentLoadingTask | null = null;
    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();
        task = pdfjs.getDocument({ url: encodeURI(src) });
        const loaded = await task.promise;
        if (cancelled) return;
        setDoc(loaded);
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();
    return () => {
      cancelled = true;
      task?.destroy();
    };
  }, [src]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.floor(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!doc || !width || !canvasRef.current) return;
    let task: RenderTask | null = null;
    let cancelled = false;
    (async () => {
      const p = await doc.getPage(page);
      if (cancelled) return;
      const base = p.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = p.getViewport({ scale: (width / base.width) * dpr });
      const canvas = canvasRef.current!;
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${viewport.height / dpr}px`;
      task = p.render({ canvas, viewport });
      await task.promise.catch(() => {});
    })();
    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [doc, page, width]);

  const total = doc?.numPages ?? 0;
  const go = (d: number) => setPage(p => Math.min(Math.max(1, p + d), total || 1));

  return (
    <div className="bg-card-grey/60">
      <div ref={boxRef} className={`relative w-full bg-white ${status === 'ready' ? '' : 'min-h-[240px]'}`}>
        {status === 'loading' && (
          <div className="absolute inset-0 grid place-items-center font-mono text-[12.5px] text-faint">Loading deck…</div>
        )}
        {status === 'error' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
            <p className="text-[15px] text-muted-ink">This deck couldn&apos;t be displayed here.</p>
            <a href={src} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink text-white px-4 py-2 text-[13px] font-semibold">
              <ExternalLink className="h-3.5 w-3.5" /> Open the PDF
            </a>
          </div>
        )}
        <canvas ref={canvasRef} aria-label={`${title}, slide ${page}${total ? ` of ${total}` : ''}`} className={`block ${status === 'ready' ? '' : 'invisible h-0'}`} />
        {status === 'ready' && total > 1 && (
          <>
            <button onClick={() => go(-1)} disabled={page === 1} aria-label="Previous slide"
              className="absolute left-0 inset-y-0 w-1/4 flex items-center justify-start pl-3 group disabled:pointer-events-none">
              <span className="glass rounded-full h-10 w-10 grid place-items-center opacity-0 group-hover:opacity-100 sm:opacity-60 transition-opacity"><ChevronLeft className="h-5 w-5" /></span>
            </button>
            <button onClick={() => go(1)} disabled={page === total} aria-label="Next slide"
              className="absolute right-0 inset-y-0 w-1/4 flex items-center justify-end pr-3 group disabled:pointer-events-none">
              <span className="glass rounded-full h-10 w-10 grid place-items-center opacity-0 group-hover:opacity-100 sm:opacity-60 transition-opacity"><ChevronRight className="h-5 w-5" /></span>
            </button>
          </>
        )}
      </div>
      {status === 'ready' && total > 1 && (
        <div className="flex items-center justify-center gap-3 py-3 border-t border-ink/8">
          <button onClick={() => go(-1)} disabled={page === 1} aria-label="Previous slide"
            className="h-8 w-8 grid place-items-center rounded-full border border-ink/12 bg-white disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button>
          <span className="font-mono text-[12.5px] text-ink-2 tabular-nums w-20 text-center">{page} / {total}</span>
          <button onClick={() => go(1)} disabled={page === total} aria-label="Next slide"
            className="h-8 w-8 grid place-items-center rounded-full border border-ink/12 bg-white disabled:opacity-30"><ChevronRight className="h-4 w-4" /></button>
        </div>
      )}
    </div>
  );
}
