import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist';

interface PdfPreviewProps {
  src: string;
  title: string;
  loadingLabel: string;
  errorTitle: string;
  errorText: string;
}

export const PdfPreview = ({
  src,
  title,
  loadingLabel,
  errorTitle,
  errorText,
}: PdfPreviewProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    let doc: PDFDocumentProxy | null = null;
    const container = containerRef.current;

    if (!container) return;

    const renderPdf = async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

        loadingTask = pdfjs.getDocument({ url: src });
        doc = await loadingTask.promise;
        if (cancelled) return;

        const width = container.clientWidth || 720;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber += 1) {
          if (cancelled) return;

          const page = await doc.getPage(pageNumber);
          const baseViewport = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (width * dpr) / baseViewport.width });

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.className = 'block h-auto w-full bg-white';
          canvas.setAttribute('role', 'img');
          canvas.setAttribute('aria-label', `${title} — page ${pageNumber}`);

          await page.render({ canvas, viewport }).promise;
          if (cancelled) return;

          container.appendChild(canvas);
        }

        if (!cancelled) setStatus('ready');
      } catch (error) {
        if (cancelled) return;
        console.error('Failed to render PDF preview', error);
        setStatus('error');
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      void loadingTask?.destroy();
      container.replaceChildren();
    };
  }, [src, title]);

  return (
    <div className="rounded-lg border border-gray-200 bg-gray-100 p-3 shadow-md dark:border-gray-800 dark:bg-zinc-800/60">
      {status === 'loading' && (
        <div
          className="flex min-h-[420px] flex-col items-center justify-center gap-3 text-gray-500 dark:text-gray-400"
          role="status"
        >
          <Loader2 className="h-6 w-6 animate-spin" strokeWidth={1.75} aria-hidden="true" />
          <span className="text-sm">{loadingLabel}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          className="flex min-h-[420px] flex-col items-center justify-center gap-2 px-4 text-center"
          role="alert"
        >
          <AlertTriangle
            className="mb-1 h-8 w-8 text-amber-500"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="font-medium text-heading dark:text-gray-100">{errorTitle}</p>
          <p className="max-w-md text-sm leading-6 tracking-normal text-gray-500 dark:text-gray-400">
            {errorText}
          </p>
        </div>
      )}

      <div ref={containerRef} className={status === 'ready' ? 'space-y-4' : ''} />
    </div>
  );
};
