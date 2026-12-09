export type Language = 'en' | 'id';

export interface TimelineText {
  title: string;
  organization: string;
  year: string;
  desc: string;
}

export interface ProjectText {
  name: string;
  description: string;
}

export interface Translation {
  nav: {
    about: string;
    journey: string;
    projects: string;
    contact: string;
    resume: string;
    navigation: string;
  };
  titles: Record<'about' | 'journey' | 'projects' | 'contact' | 'resume', string>;
  about: {
    bio: string[];
    closing: string;
    contactLink: string;
    resumeLink: string;
  };
  journey: {
    title: string;
    timeline: TimelineText[];
  };
  projects: {
    title: string;
    items: Record<string, ProjectText>;
  };
  contact: {
    title: string;
    downloadResume: string;
    location: string;
  };
  resume: {
    title: string;
    hint: string;
    download: string;
    openNewTab: string;
    loading: string;
    errorTitle: string;
    fallback: string;
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  language: {
    label: string;
    toEnglish: string;
    toIndonesian: string;
  };
  ui: {
    skip: string;
    screenshot: string;
    openProject: string;
    githubRepo: string;
    openMenu: string;
    closeMenu: string;
  };
}

const en: Translation = {
  nav: {
    about: 'About',
    journey: 'Journey',
    projects: 'Projects',
    contact: 'Reach me!',
    resume: 'Resume',
    navigation: 'Primary navigation',
  },
  titles: {
    about: 'Home - NoviHe',
    journey: 'Journey - NoviHe',
    projects: 'Projects - NoviHe',
    contact: 'Reach Me - NoviHe',
    resume: 'Resume - NoviHe',
  },
  about: {
    bio: [
      "Hi! I'm Novi, a full-stack developer who builds web applications with Laravel and native Android apps with Kotlin. I enjoy turning real-world problems into systems that are clean, fast, and easy to use.",
      'My interest in software began with software engineering studies, where I built a strong foundation in programming and databases. Since then I have kept sharpening my skills in web architecture, database design, and application development, including industry experience at PT. CitCall Teknologi Indonesia.',
      'I believe user experience, architecture, and code quality belong together. I am used to breaking down complex problems, designing efficient database schemas, and delivering responsive interfaces that feel light.',
      'The tools I use every day include HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, PHP, Laravel, Kotlin, MySQL, and Git. For Android development, I work with Kotlin, Android SDK, REST APIs, and ViewModel.',
      'I can work with AI agents and use AI practically: writing clear prompts for tools like ChatGPT, Claude, and Gemini; using generative tools such as Copilot and Midjourney for content and images; automating repetitive tasks with Zapier; and using AI-assisted analysis to spot patterns and support decisions — while understanding AI’s limits and using it responsibly.',
      'I am currently open to freelance projects, from Laravel-based web applications and Android apps to information systems and databases. You can see my project list on the projects page.',
    ],
    closing:
      "If you'd like to collaborate or have a project in mind, feel free to {contact}. You can also view {resume}.",
    contactLink: 'contact me',
    resumeLink: 'my resume',
  },
  journey: {
    title: 'My Journey',
    timeline: [
      {
        title: 'Freelance Full Stack Developer',
        organization: 'Independent Dev',
        year: '2020 - Present',
        desc: 'Building custom Laravel web applications, native Android apps, company information systems, and database integrations for a range of clients.',
      },
      {
        title: 'Internship (PKL)',
        organization: 'PT. CitCall Teknologi Indonesia',
        year: '2019',
        desc: 'Contributed to the development and testing of telecommunications backend software, gaining insight into industry-scale system infrastructure.',
      },
      {
        title: 'IoT Exhibition Team (Smart Home System)',
        organization: 'SMKN 1 Padaherang',
        year: '2019',
        desc: "Designed a microcontroller-based Smart Home system architecture with relay automation and wireless sensor monitoring for the school's technology exhibition.",
      },
      {
        title: 'SMK Negeri 1 Padaherang',
        organization: 'Software Engineering (RPL)',
        year: '2017 - 2020',
        desc: 'Studied programming algorithms, web engineering (PHP & MySQL), OOP, desktop application development, and relational database architecture.',
      },
    ],
  },
  projects: {
    title: 'My Projects',
    items: {
      'pengaduan-app': {
        name: 'Laravel Complaint App',
        description:
          'A community complaint platform for Ciganjeng Damai built with Laravel, featuring multi-role authentication (Citizens, Officers, Admins), real-time report tracking, and recap exports.',
      },
      'cexcanger-app': {
        name: 'Kotlin CEXCANGER App',
        description:
          'A mobile app for instant foreign currency conversion with up-to-date market rates, a modern interface, and fast native performance.',
      },
      'laravel-sida': {
        name: 'Laravel Asset Data Information System',
        description:
          'A web-based Asset Data Information System (SIDA) for recording, inventorying, categorizing, and monitoring company asset depreciation.',
      },
      'lelang-ikan': {
        name: 'PHP Fish Auction (Apriori Data Mining)',
        description:
          "A fisheries auction system integrated with the Apriori data-mining algorithm to analyze transaction association patterns in fishermen's auction data.",
      },
      'penggajian-app': {
        name: 'PHP Payroll App',
        description:
          'A complete employee payroll system with allowance calculations, attendance deductions, digital payslip generation, and monthly reports.',
      },
      'smarthome-iot': {
        name: 'IoT Smart Home Project',
        description:
          'A smart home automation prototype with wireless control of electronic devices, motion and temperature sensors via a microcontroller, and a web interface.',
      },
      'laravel-spk': {
        name: 'Laravel Decision Support System (DSS)',
        description:
          'A Decision Support System (DSS) app that uses multi-criteria weighting to recommend the best objective decisions.',
      },
      't-hypestor': {
        name: 'Develop Project T-Hypestor',
        description:
          'A web platform for an exclusive apparel and streetwear product catalog with dynamic inventory management and an order cart.',
      },
      'github-user-app': {
        name: 'Kotlin Github User App',
        description:
          'A native Android app for searching GitHub accounts, browsing repositories, followers, and user profiles using the GitHub Public REST API and ViewModel.',
      },
      'tbl-cargo': {
        name: 'Develop Project TBL-Cargo',
        description:
          'A cargo manifest and logistics tracking system for centralized monitoring of shipment status across regions.',
      },
    },
  },
  contact: {
    title: 'Reach Me!',
    downloadResume: 'Download Resume (PDF)',
    location: 'Pangandaran, West Java, Indonesia',
  },
  resume: {
    title: 'Resume',
    hint: 'Preview the PDF below, then download it when you are ready.',
    download: 'Download PDF',
    openNewTab: 'Open in new tab',
    loading: 'Rendering PDF preview…',
    errorTitle: 'Preview failed to load',
    fallback:
      'Open the PDF in a new tab to view it, or download a copy.',
  },
  theme: {
    toLight: 'Enable light mode',
    toDark: 'Enable dark mode',
  },
  language: {
    label: 'Language',
    toEnglish: 'Switch to English',
    toIndonesian: 'Switch to Indonesian',
  },
  ui: {
    skip: 'Skip to content',
    screenshot: 'Screenshot of',
    openProject: 'Open',
    githubRepo: 'GitHub repository',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
};

const id: Translation = {
  nav: {
    about: 'Tentang',
    journey: 'Perjalanan',
    projects: 'Proyek',
    contact: 'Hubungi saya',
    resume: 'Resume',
    navigation: 'Navigasi utama',
  },
  titles: {
    about: 'Home - NoviHe',
    journey: 'Perjalanan - NoviHe',
    projects: 'Proyek - NoviHe',
    contact: 'Hubungi Saya - NoviHe',
    resume: 'Resume - NoviHe',
  },
  about: {
    bio: [],
    closing:
      'Jika Anda ingin berkolaborasi atau punya proyek yang ingin dikerjakan, silakan {contact}. Anda juga dapat melihat {resume}.',
    contactLink: 'hubungi saya',
    resumeLink: 'resume saya',
  },
  journey: {
    title: 'Perjalanan Saya',
    timeline: [],
  },
  projects: {
    title: 'Proyek Saya',
    items: {},
  },
  contact: {
    title: 'Hubungi Saya',
    downloadResume: 'Unduh Resume (PDF)',
    location: 'Pangandaran, Jawa Barat, Indonesia',
  },
  resume: {
    title: 'Resume',
    hint: 'Lihat pratinjau PDF di bawah, lalu unduh jika sudah cocok.',
    download: 'Unduh PDF',
    openNewTab: 'Buka di tab baru',
    loading: 'Memuat pratinjau PDF…',
    errorTitle: 'Pratinjau gagal dimuat',
    fallback:
      'Buka PDF di tab baru untuk melihatnya, atau unduh salinannya.',
  },
  theme: {
    toLight: 'Aktifkan mode terang',
    toDark: 'Aktifkan mode gelap',
  },
  language: {
    label: 'Bahasa',
    toEnglish: 'Ganti ke Bahasa Inggris',
    toIndonesian: 'Ganti ke Bahasa Indonesia',
  },
  ui: {
    skip: 'Lewati ke konten',
    screenshot: 'Tangkapan layar',
    openProject: 'Buka',
    githubRepo: 'Repositori GitHub',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
  },
};

export const translations: Record<Language, Translation> = { en, id };
