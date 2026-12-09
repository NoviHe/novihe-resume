import { Briefcase, Cpu, GraduationCap } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { useLanguage } from '../i18n/useLanguage';

const iconFor = (title: string, type: string) => {
  if (type === 'education') {
    return { Icon: GraduationCap, color: 'text-amber-500' };
  }
  if (title.toLowerCase().includes('iot')) {
    return { Icon: Cpu, color: 'text-emerald-500' };
  }
  return { Icon: Briefcase, color: 'text-blue-500 dark:text-blue-400' };
};

export const JourneyPage = () => {
  const { t } = useLanguage();

  const items = resumeData.timeline.map((item, index) => {
    const translated = t.journey.timeline[index];
    return {
      ...item,
      title: translated?.title ?? item.title,
      organization: translated?.organization ?? item.organization,
      year: translated?.year ?? item.year,
      desc: translated?.desc ?? item.desc,
    };
  });

  return (
    <section className="content">
      <div className="container-prose">
        <h1 className="mb-10 text-center text-3xl font-bold sm:text-[2rem]">{t.journey.title}</h1>

        <ul className="list-none pl-0">
          {items.map((item) => {
            const { Icon, color } = iconFor(item.title, item.type);

            return (
              <li key={`${item.year}-${item.title}`} className="mb-5">
                <div className="flex items-center gap-3">
                  <Icon className={`h-6 w-6 shrink-0 ${color}`} strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-lg font-bold">{item.title}</span>
                </div>

                <p className="mb-0 ml-10 mt-1 text-sm leading-6 tracking-normal text-gray-500 dark:text-gray-400">
                  {item.organization} &middot; {item.year}
                </p>

                <div className="ml-10 py-4 leading-loose dark:opacity-80">{item.desc}</div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
