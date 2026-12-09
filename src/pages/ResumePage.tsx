import { Download, ExternalLink } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { PdfPreview } from '../components/PdfPreview';
import { useLanguage } from '../i18n/useLanguage';

export const ResumePage = () => {
  const { t } = useLanguage();
  const { cvFile, name } = resumeData.profile;

  const downloadLink = (
    <a
      href={cvFile}
      download
      className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white no-underline transition-colors duration-200 hover:bg-blue-700 hover:text-white"
    >
      <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      {t.resume.download}
    </a>
  );

  const openLink = (
    <a
      href={cvFile}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-heading no-underline transition-colors duration-200 hover:border-gray-400 hover:text-heading dark:border-gray-600 dark:text-gray-200 dark:hover:border-gray-400 dark:hover:text-white"
    >
      <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      {t.resume.openNewTab}
    </a>
  );

  return (
    <section className="content">
      <div className="mx-auto w-full max-w-[75ch] px-3">
        <h1 className="mb-3 text-center text-3xl font-bold sm:text-[2rem]">{t.resume.title}</h1>
        <p className="mb-6 text-center text-sm leading-6 tracking-normal text-gray-500 dark:text-gray-400">
          {t.resume.hint}
        </p>

        <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
          {downloadLink}
          {openLink}
        </div>

        <PdfPreview
          src={cvFile}
          title={name}
          loadingLabel={t.resume.loading}
          errorTitle={t.resume.errorTitle}
          errorText={t.resume.fallback}
        />
      </div>
    </section>
  );
};
