import { resumeData } from '../data/resumeData';
import { useLanguage } from '../i18n/useLanguage';

export const AboutPage = () => {
  const { profile } = resumeData;
  const { t } = useLanguage();
  const paragraphs = t.about.bio.length > 0 ? t.about.bio : profile.bio;
  const links = new Map([
    ['{contact}', { href: '#/contact', label: t.about.contactLink }],
    ['{projects}', { href: '#/projects', label: t.about.projectsLink }],
    ['{resume}', { href: '#/resume', label: t.about.resumeLink }],
  ]);

  const renderText = (text: string) =>
    text.split(/(\{contact\}|\{projects\}|\{resume\})/g).map((part, index) => {
      const link = links.get(part);
      if (!link) return part;

      return (
        <a key={`${part}-${index}`} href={link.href} className="underline underline-offset-4">
          {link.label}
        </a>
      );
    });

  return (
    <section className="content">
      <div className="container-prose">
        <h1 className="page-title">{profile.name}</h1>

        <div className="prose-flow">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{renderText(paragraph)}</p>
          ))}
        </div>

        <hr />

        <p>{renderText(t.about.closing)}</p>
      </div>
    </section>
  );
};
