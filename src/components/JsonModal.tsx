import { useEffect, useRef, useState } from 'react';
import { Copy, Upload, X } from 'lucide-react';
import type { RoadmapState } from '../types/roadmap';

interface JsonModalProps {
  mode: 'export' | 'import' | null;
  state: RoadmapState;
  onClose: () => void;
  onImport: (nextState: Partial<RoadmapState>) => void;
}

export function JsonModal({ mode, state, onClose, onImport }: JsonModalProps) {
  const [text, setText] = useState('');
  const [feedback, setFeedback] = useState<{
    message: string;
    isError: boolean;
  } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setFeedback(null);
    if (mode === 'export') {
      setText(JSON.stringify(state, null, 2));
    } else if (mode === 'import') {
      setText('');
    }
  }, [mode, state]);

  if (!mode) return null;

  async function handleAction() {
    if (mode === 'export') {
      textareaRef.current?.select();
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        }
      } catch {
        // Fallback selection is still active
      }
      setFeedback({
        message: 'JSON selected & copied to clipboard.',
        isError: false,
      });
    } else {
      try {
        const parsed = JSON.parse(text) as Partial<RoadmapState>;
        if (!parsed || !Array.isArray(parsed.phases)) {
          throw new Error('Invalid snapshot');
        }
        onImport(parsed);
        onClose();
      } catch {
        setFeedback({
          message: 'Invalid JSON format. Please check your input.',
          isError: true,
        });
      }
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-lg bg-zinc-ground-overlay">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="json-modal-title"
        className="w-full max-w-[42rem] rounded-md bg-surface border border-zinc-border overflow-hidden flex flex-col"
      >
        <header className="px-xl py-md border-b border-zinc-border bg-surface-container-low flex items-center justify-between">
          <h2 id="json-modal-title" className="font-headline text-headline-md text-on-surface">
            {mode === 'export' ? 'Export Progress JSON' : 'Import Progress JSON'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </header>

        <div className="p-xl flex flex-col gap-md">
          <p className="font-body text-body-sm text-on-surface-variant">
            {mode === 'export'
              ? 'Copy your Sentinel v8 roadmap progress, concept lab predictions, and linked resources below.'
              : 'Paste a previously exported JSON snapshot to restore your progress.'}
          </p>
          <textarea
            ref={textareaRef}
            rows={12}
            value={text}
            readOnly={mode === 'export'}
            onChange={(e) => setText(e.target.value)}
            placeholder={
              mode === 'import' ? 'Paste exported Sentinel v8 JSON here...' : undefined
            }
            className="w-full p-md rounded bg-zinc-ground border border-zinc-border font-mono text-mono-xs text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
          {feedback && (
            <p
              className={`font-mono text-mono-xs ${
                feedback.isError ? 'text-error' : 'text-secondary'
              }`}
            >
              {feedback.message}
            </p>
          )}
        </div>

        <footer className="px-xl py-md border-t border-zinc-border bg-surface-container-low flex items-center justify-end gap-sm">
          <button
            type="button"
            onClick={onClose}
            className="px-md py-sm rounded bg-surface-container text-on-surface font-label text-label-sm border border-zinc-border hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleAction}
            className="inline-flex items-center gap-xs px-md py-sm rounded bg-primary-container text-on-primary-container font-label text-label-sm border border-primary-border hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            {mode === 'export' ? (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{mode === 'export' ? 'Copy JSON' : 'Apply JSON'}</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
