import { resumeData } from '../data/resumeData';
import { useLanguage } from '../i18n/useLanguage';

export const AboutPage = () => {
  const { profile } = resumeData;
  const { t } = useLanguage();
  const paragraphs = t.about.bio.length > 0 ? t.about.bio : profile.bio;
  const closing = t.about.closing.split(/(\{contact\}|\{resume\})/g);

  return (
    <section className="content">
      <div className="container-prose">
        <h1 className="pb-8 pt-16 text-center text-3xl font-bold sm:text-[2rem]">{profile.name}</h1>

        <div className="prose-flow">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <hr />

        <p>
          {closing.map((part, index) => {
            if (part === '{contact}') {
              return (
                <a key={`contact-${index}`} href="#/contact" className="underline underline-offset-4">
                  {t.about.contactLink}
                </a>
              );
            }

            if (part === '{resume}') {
              return (
                <a
                  key={`resume-${index}`}
                  href="#/resume"
                  className="underline underline-offset-4"
                >
                  {t.about.resumeLink}
                </a>
              );
            }

            return part;
          })}
        </p>
      </div>
    </section>
  );
};
