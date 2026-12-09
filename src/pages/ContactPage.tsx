import { Download, Mail } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon } from '../components/Icons';
import { useLanguage } from '../i18n/useLanguage';

const iconClass = 'h-6 w-6 shrink-0';

export const ContactPage = () => {
  const { profile, socials } = resumeData;
  const { t } = useLanguage();
  const github = socials.find((social) => social.name === 'GitHub');
  const linkedin = socials.find((social) => social.name === 'LinkedIn');
  const instagram = socials.find((social) => social.name === 'Instagram');
  const facebook = socials.find((social) => social.name === 'Facebook');

  return (
    <section className="content">
      <div className="container-prose">
        <h1 className="mb-10 text-center text-3xl font-bold sm:text-[2rem]">{t.contact.title}</h1>

        <div className="mx-auto max-w-[300px]">
          <div className="mb-5 flex items-center gap-3">
            <Mail className={`${iconClass} text-red-500`} strokeWidth={1.75} aria-hidden="true" />
            <a href={`mailto:${profile.email}`} className="no-underline hover:underline">
              {profile.email}
            </a>
          </div>

          {github && (
            <div className="mb-5 flex items-center gap-3">
              <GithubIcon className={`${iconClass} text-gray-900 dark:text-gray-100`} />
              <a href={github.url} target="_blank" rel="noreferrer" className="no-underline hover:underline">
                {github.handle}
              </a>
            </div>
          )}

          {linkedin && (
            <div className="mb-5 flex items-center gap-3">
              <LinkedinIcon className={`${iconClass} text-sky-600`} />
              <a href={linkedin.url} target="_blank" rel="noreferrer" className="no-underline hover:underline">
                {linkedin.handle}
              </a>
            </div>
          )}

          {instagram && (
            <div className="mb-5 flex items-center gap-3">
              <InstagramIcon className={`${iconClass} text-rose-500`} />
              <a href={instagram.url} target="_blank" rel="noreferrer" className="no-underline hover:underline">
                {instagram.handle}
              </a>
            </div>
          )}

          {facebook && (
            <div className="mb-5 flex items-center gap-3">
              <FacebookIcon className={`${iconClass} text-blue-600`} />
              <a href={facebook.url} target="_blank" rel="noreferrer" className="no-underline hover:underline">
                {facebook.handle}
              </a>
            </div>
          )}

          <div className="mt-8 flex items-center gap-3">
            <Download className={`${iconClass} text-gray-500 dark:text-gray-400`} strokeWidth={1.75} aria-hidden="true" />
            <a href={profile.cvFile} download className="no-underline hover:underline">
              {t.contact.downloadResume}
            </a>
          </div>

          <p className="mt-8 text-sm leading-6 text-gray-500 dark:text-gray-400">{t.contact.location}</p>
        </div>
      </div>
    </section>
  );
};
