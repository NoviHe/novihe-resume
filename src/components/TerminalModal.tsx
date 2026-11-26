import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { useModal } from '../hooks/useModal';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
}

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'exp', 'contact', 'cv', 'clear'];

const Cmd: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="phosphor text-accent">{children}</span>
);

const welcome: CommandLog = {
  id: 'init',
  command: '',
  output: (
    <p className="text-ink-2">
      Terminal portofolio {resumeData.profile.name}. Ketik <Cmd>help</Cmd> untuk melihat perintah.
    </p>
  ),
};

export const TerminalModal: React.FC<TerminalModalProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [logs, setLogs] = useState<CommandLog[]>([welcome]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useModal(isOpen, onClose);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs]);

  if (!isOpen) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);
    setInputVal('');

    let output: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        output = (
          <dl className="grid grid-cols-[88px_1fr] gap-x-4 gap-y-1">
            {[
              ['about', 'Profil dan bio singkat'],
              ['skills', 'Teknologi yang dikuasai'],
              ['projects', `Daftar ${resumeData.projects.length} proyek`],
              ['edu', 'Riwayat pendidikan'],
              ['exp', 'Pengalaman kerja'],
              ['contact', 'Kanal komunikasi'],
              ['cv', 'Unduh CV (PDF)'],
              ['clear', 'Bersihkan layar'],
            ].map(([name, desc]) => (
              <React.Fragment key={name}>
                <dt><Cmd>{name}</Cmd></dt>
                <dd className="text-ink-2">{desc}</dd>
              </React.Fragment>
            ))}
          </dl>
        );
        break;

      case 'about':
      case 'whoami':
        output = (
          <div className="space-y-1 text-ink-2">
            <p className="text-ink">{resumeData.profile.name} ({resumeData.profile.handle})</p>
            <p>{resumeData.profile.role}</p>
            <p>{resumeData.profile.location}</p>
            <p className="pt-1">{resumeData.profile.shortBio}</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-1 text-ink-2">
            <p>{resumeData.skills.map((s) => s.name).join(', ')}</p>
            <p>{resumeData.additionalTech.join(', ')}</p>
          </div>
        );
        break;

      case 'projects':
      case 'works':
        output = (
          <ol className="space-y-2">
            {resumeData.projects.map((p, idx) => (
              <li key={p.id}>
                <span className="text-ink-3">{String(idx + 1).padStart(2, '0')}</span>{' '}
                <span className="text-ink">{p.name}</span>{' '}
                <span className="text-ink-3">— {p.categoryLabel}</span>
                {(p.demoUrl || p.githubUrl) && (
                  <span className="ml-2 inline-flex gap-3">
                    {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">demo</a>}
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">repo</a>}
                  </span>
                )}
              </li>
            ))}
          </ol>
        );
        break;

      case 'edu':
        output = (
          <div className="space-y-1 text-ink-2">
            {resumeData.timeline.filter((t) => t.type === 'education').map((e) => (
              <p key={e.year}>
                <span className="text-ink-3">{e.year}</span> {e.title} — {e.organization}
              </p>
            ))}
          </div>
        );
        break;

      case 'exp':
        output = (
          <div className="space-y-2 text-ink-2">
            {resumeData.timeline.filter((t) => t.type === 'experience').map((e) => (
              <div key={e.title}>
                <p>
                  <span className="text-ink-3">{e.year}</span> <span className="text-ink">{e.title}</span> — {e.organization}
                </p>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <dl className="grid grid-cols-[88px_1fr] gap-x-4 gap-y-1 text-ink-2">
            <dt className="text-ink-3">email</dt>
            <dd>{resumeData.profile.email}</dd>
            {resumeData.socials.map((s) => (
              <React.Fragment key={s.name}>
                <dt className="text-ink-3">{s.name.toLowerCase()}</dt>
                <dd className="min-w-0 break-all">
                  <a href={s.url} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">{s.url}</a>
                </dd>
              </React.Fragment>
            ))}
          </dl>
        );
        break;

      case 'cv':
      case 'download': {
        output = (
          <p className="text-ink-2">
            Mengunduh CV…{' '}
            <a href={resumeData.profile.cvFile} download className="text-accent underline underline-offset-2">
              Klik di sini jika unduhan tidak berjalan
            </a>
          </p>
        );
        const link = document.createElement('a');
        link.href = resumeData.profile.cvFile;
        link.download = 'Resume-Novi-Herlambang.pdf';
        link.click();
        break;
      }

      case 'clear':
        setLogs([]);
        return;

      case 'sudo':
      case 'sudo su':
        output = <p className="text-red-400">Permission denied.</p>;
        break;

      default:
        output = (
          <p className="text-red-400">
            Perintah tidak dikenal: {cmd}. Ketik <Cmd>help</Cmd> untuk daftar perintah.
          </p>
        );
    }

    setLogs((prev) => [...prev, { id: `cmd-${Date.now()}`, command: raw, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(inputVal);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx < history.length) {
          setHistoryIndex(nextIdx);
          setInputVal(history[nextIdx]);
        } else {
          setHistoryIndex(-1);
          setInputVal('');
        }
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        onClick={(e) => e.stopPropagation()}
        className="window scanlines flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden bg-[#0d0c09] font-mono text-[13px] leading-relaxed sm:h-[540px]"
      >
        <div className="flex items-center justify-between border-b border-line-strong bg-elevated py-1.5 pl-4 pr-2">
          <span className="text-xs text-ink-3">novi@portfolio: ~</span>
          <div className="flex items-center gap-3">
            <kbd className="kbd hidden sm:inline-flex">Esc</kbd>
            <button type="button" onClick={onClose} className="icon-btn h-8 w-8 border-transparent" aria-label="Tutup terminal">
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 space-y-4 overflow-y-auto p-4"
          onClick={() => inputRef.current?.focus()}
        >
          {logs.map((log) => (
            <div key={log.id}>
              {log.command && (
                <p className="text-ink">
                  <span className="phosphor text-accent">$</span> {log.command}
                </p>
              )}
              <div className={log.command ? 'mt-1' : ''}>{log.output}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-t border-line px-4 py-2">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => {
                runCommand(cmd);
                inputRef.current?.focus();
              }}
              className="shrink-0 rounded-sm border border-line-strong px-2 py-1 text-xs text-ink-2 transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              {cmd}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-line px-4 py-3">
          <label htmlFor="terminal-input" className="phosphor text-accent">
            $<span className="sr-only">Perintah</span>
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="ketik perintah, misalnya help"
            className="flex-1 bg-transparent text-ink placeholder:text-ink-3 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
};
