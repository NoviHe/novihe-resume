import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { Section } from './Section';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context); the address stays visible for manual copy
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compose mailto matching original CV logic
    const { name, email, subject, message } = formData;
    const bodyText = `Halo Novi,\n\nNama: ${name || 'Anonymous'}\nEmail: ${email || '-'}\n\nPesan:\n${message || '-'}`;
    const mailtoUrl = `mailto:${resumeData.profile.email}?subject=${encodeURIComponent(subject || 'Inquiry Proyek dari Portfolio')}&body=${encodeURIComponent(bodyText)}`;

    setStatusMessage('Membuka aplikasi email Anda…');
    window.location.href = mailtoUrl;
  };

  return (
    <Section id="contact" index="05" title="Kontak">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div>
          <p className="text-xl font-semibold leading-snug tracking-tight text-ink">Punya proyek yang ingin dikerjakan?</p>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
            Tersedia untuk proyek freelance web (Laravel, PHP), aplikasi Android (Kotlin), dan
            sistem database.
          </p>

          <div className="mt-8">
            <p className="meta">Email</p>
            <div className="mt-1 flex items-center gap-2">
              <a href={`mailto:${resumeData.profile.email}`} className="font-mono text-[15px] font-medium text-ink hover:text-accent">
                {resumeData.profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="icon-btn h-8 w-8 border-transparent"
                aria-label={copiedEmail ? 'Email tersalin' : 'Salin alamat email'}
                title={copiedEmail ? 'Tersalin' : 'Salin'}
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-ok" strokeWidth={2} />
                ) : (
                  <Copy className="h-4 w-4" strokeWidth={1.75} />
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copiedEmail ? 'Alamat email tersalin' : ''}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <p className="meta">Lokasi</p>
            <p className="mt-1 text-[15px] text-ink">{resumeData.profile.location}</p>
          </div>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {resumeData.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-11 items-center justify-between gap-4 py-2 text-[15px]"
                >
                  <span className="text-ink">{s.name}</span>
                  <span className="flex items-center gap-1 font-mono text-[13px] text-ink-3 group-hover:text-accent">
                    {s.handle}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="window space-y-5 p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-sm font-medium text-ink">Nama</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="field"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-sm font-medium text-ink">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="nama@perusahaan.com"
                className="field"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="block text-sm font-medium text-ink">
              Subjek <span className="font-normal text-ink-3">(opsional)</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Pembuatan aplikasi web Laravel"
              className="field"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-ink">Pesan</label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Jelaskan kebutuhan proyek Anda…"
              className="field resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" className="btn-primary min-h-11 px-5">
              <Send className="h-4 w-4" strokeWidth={2} />
              Kirim pesan
            </button>
            <p role="status" className="text-sm text-ink-2">
              {statusMessage}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
};
