export interface SkillItem {
  name: string;
  icon: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Tools';
  level: number; // 0 - 100
  color: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  type: 'education' | 'experience';
  desc: string;
  badge: string;
}

export const resumeData = {
  profile: {
    name: "Novi Herlambang",
    handle: "NoviHe",
    role: "Full Stack Developer",
    status: "READY_FOR_COMMISSION",
    birthPlace: "Ciamis, Jawa Barat",
    birthDate: "26 September 2001",
    location: "Pangandaran, Jawa Barat, Indonesia",
    coordinates: "LAT: -7.683 // LNG: 108.647",
    email: "noovv9@gmail.com",
    phone: "+62 82X-XXXX-XXXX",
    avatar: "./assets/img/profil.png",
    cvFiles: {
      en: "./assets/file/Resume-Novi-Herlambang-EN.pdf",
      id: "./assets/file/Resume-Novi-Herlambang.pdf",
    },
    shortBio: "Full Stack Developer dengan fokus pada arsitektur web modern menggunakan PHP/Laravel, JavaScript, serta aplikasi Android native dengan Kotlin. Terbiasa bekerja dengan AI agent dan alur kerja pengembangan berbantuan AI.",
    extendedBio: "Memiliki fondasi kuat dalam rekayasa perangkat lunak, diperkaya dengan pengalaman industri di PT. CitCall Teknologi Indonesia dan berbagai proyek sistem informasi riil. Terbiasa membedah masalah kompleks, mendesain skema database yang efisien, dan menghadirkan user interface responsif bertenaga tinggi.",
    bio: [
      "Halo! Saya Novi, seorang full-stack developer yang membangun aplikasi web dengan Laravel dan aplikasi Android native dengan Kotlin. Saya menikmati proses mengubah masalah nyata menjadi sistem yang rapi, cepat, dan mudah dipakai.",
      "Studi rekayasa perangkat lunak membentuk cara saya bekerja. Saya mengurai masalah kompleks, merancang basis data yang efisien, dan membangun antarmuka responsif. {projects} untuk melihat penerapannya.",
      "Tools yang saya gunakan sehari-hari mencakup HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, PHP, Laravel, Kotlin, MySQL, dan Git. Untuk pengembangan Android, saya bekerja dengan Kotlin, Android SDK, REST API, dan ViewModel.",
      "Saya bisa bekerja dengan AI agent dan memanfaatkan AI secara praktis: menulis prompt yang jelas untuk tools seperti ChatGPT, Claude, dan Gemini; memakai tools generatif seperti Suno dan Google Flow untuk konten, musik, dan gambar; serta memakai analisis berbantuan AI untuk melihat pola dan mendukung keputusan, dengan pemahaman batasan AI dan penggunaannya secara bertanggung jawab.",
      "Saat ini saya terbuka untuk proyek freelance, mulai dari aplikasi web berbasis Laravel, aplikasi Android, hingga sistem informasi dan database.",
    ],
  },

  socials: [
    {
      name: "GitHub",
      url: "https://github.com/NoviHe/",
      icon: "Github",
      handle: "@NoviHe",
      color: "#00f0ff"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/novi-herlambang/",
      icon: "Linkedin",
      handle: "Novi Herlambang",
      color: "#0a66c2"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/herlambang.saja/",
      icon: "Instagram",
      handle: "@herlambang.saja",
      color: "#ff007f"
    },
    {
      name: "Facebook",
      url: "https://web.facebook.com/herlambang.kun.3/",
      icon: "Facebook",
      handle: "Novi Herlambang",
      color: "#1877f2"
    }
  ],

  skills: [
    {
      name: "HTML5",
      icon: "./assets/img/Skils/html.png",
      category: "Frontend",
      level: 95,
      color: "#e34f26"
    },
    {
      name: "CSS3",
      icon: "./assets/img/Skils/css.png",
      category: "Frontend",
      level: 90,
      color: "#1572b6"
    },
    {
      name: "JavaScript",
      icon: "./assets/img/Skils/js.png",
      category: "Frontend",
      level: 88,
      color: "#f7df1e"
    },
    {
      name: "jQuery",
      icon: "./assets/img/Skils/jquery.png",
      category: "Frontend",
      level: 85,
      color: "#0769ad"
    },
    {
      name: "Bootstrap",
      icon: "./assets/img/Skils/bootstrap.png",
      category: "Frontend",
      level: 92,
      color: "#7952b3"
    },
    {
      name: "PHP",
      icon: "./assets/img/Skils/php.png",
      category: "Backend",
      level: 90,
      color: "#777bb4"
    },
    {
      name: "Laravel",
      icon: "./assets/img/Skils/laravel.png",
      category: "Backend",
      level: 94,
      color: "#ff2d20"
    },
    {
      name: "Kotlin",
      icon: "./assets/img/Skils/kotlin.png",
      category: "Mobile",
      level: 80,
      color: "#7f52ff"
    }
  ] as SkillItem[],

  additionalTech: [
    "MySQL Database", "RESTful APIs", "Git & GitHub", "Tailwind CSS",
    "Postman", "Responsive Web Design"
  ],

  timeline: [
    {
      year: "2020 - Sekarang",
      title: "Freelance Full Stack Developer",
      organization: "Independent Dev",
      type: "experience",
      desc: "Mengembangkan aplikasi web kustom berbasis Laravel, aplikasi Android native, sistem informasi perusahaan, serta integrasi database untuk berbagai klien.",
      badge: "ACTIVE"
    },
    {
      year: "2019",
      title: "Praktek Kerja Lapangan (PKL)",
      organization: "PT. CitCall Teknologi Indonesia",
      type: "experience",
      desc: "Berperan dalam pengembangan dan pengujian software backend telekomunikasi, memperluas wawasan mengenai infrastruktur sistem skala industri.",
      badge: "INDUSTRY"
    },
    {
      year: "2019",
      title: "Team Pameran IoT (Smart Home System)",
      organization: "SMKN 1 Padaherang",
      type: "experience",
      desc: "Merancang arsitektur sistem Smart Home berbasis mikrokontroler, otomatisasi relay, dan monitoring sensor nirkabel untuk pameran teknologi sekolah.",
      badge: "INNOVATION"
    },
    {
      year: "2017 - 2020",
      title: "SMK Negeri 1 Padaherang",
      organization: "Jurusan Rekayasa Perangkat Lunak (RPL)",
      type: "education",
      desc: "Mempelajari algoritma pemrograman, rekayasa web (PHP & MySQL), OOP, pengembangan aplikasi desktop, dan arsitektur database relasional.",
      badge: "GRADUATED"
    }
  ] as TimelineItem[]
};
