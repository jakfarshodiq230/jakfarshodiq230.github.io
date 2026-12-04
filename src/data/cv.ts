export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  period: string;
  type: LocalizedText;
  location: string;
  tech: string[];
  highlights: {
    title: LocalizedText;
    description: LocalizedText;
  }[];
}

export type ProjectCategory = "all" | "enterprise" | "mobile" | "pos" | "academic" | "ai";

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  summary: LocalizedText;
  tech: string[];
  repoUrl?: string;
  isPrivateRepo?: boolean;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items?: string[];
  subGroups?: {
    label: LocalizedText;
    items: string[];
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  category: LocalizedText;
}

export interface SocialLinkItem {
  id: string;
  platform:
    | "whatsapp"
    | "linkedin"
    | "github"
    | "email"
    | "telegram"
    | "instagram"
    | "x"
    | "youtube";
  label: string;
  handle: string;
  href: string;
  actionText: LocalizedText;
}

/**
 * Format dinamis untuk menambah section baru di masa depan
 * (misalnya: Organisasi, Penghargaan, Publikasi, Bahasa, dll.)
 * Setiap item di `extraSections` otomatis tampil di Website, Cetak CV, dan Download PDF ATS.
 */
export type CustomSection =
  | {
      id: string;
      format: "bullets";
      title: LocalizedText;
      items: LocalizedText[];
    }
  | {
      id: string;
      format: "paragraph";
      title: LocalizedText;
      content: LocalizedText;
    }
  | {
      id: string;
      format: "keyValue";
      title: LocalizedText;
      items: {
        label: LocalizedText;
        value: LocalizedText;
      }[];
    }
  | {
      id: string;
      format: "entries";
      title: LocalizedText;
      entries: {
        heading: LocalizedText;
        subheading?: LocalizedText;
        period?: string;
        description?: LocalizedText;
        bullets?: LocalizedText[];
      }[];
    };

export const profile = {
  name: "Jakfar Shodiq",
  role: {
    id: "Full Stack Software Engineer",
    en: "Full Stack Software Engineer",
  },
  location: "Pekanbaru, Riau",
  locationFull: "Pekanbaru, Riau, Indonesia",
  phone: "+62 812-6862-7460",
  phoneHref: "https://wa.me/6281268627460",
  email: "jakfarshodiq230@gmail.com",
  github: "https://github.com/jakfarshodiq230",
  githubDisplay: "github.com/jakfarshodiq230",
  linkedin: "https://www.linkedin.com/in/jakfarshodiq230",
  linkedinDisplay: "www.linkedin.com/in/jakfarshodiq230",
  summary: {
    id: "Lulusan S1 Teknik Informatika Universitas Islam Riau (IPK 3.51) dengan pengalaman lebih dari 6 tahun sebagai Full Stack Software Engineer. Terampil merancang, mengembangkan, dan mengintegrasikan sistem perangkat lunak skala enterprise dan pelayanan publik menggunakan Golang, Laravel, Python, dan Vue.js. Memiliki rekam jejak kuat dalam arsitektur Microservices, RESTful API Integration, High-Throughput Database Management, otentikasi terpusat berbasis Microsoft LDAP maupun OAuth / Social Auth, serta otomasi deployment CI/CD (GitHub Actions), Docker, dan administrasi Remote Server VPS.",
    en: "Informatics Engineering graduate from Universitas Islam Riau (GPA 3.51) with over 6 years of experience as a Full Stack Software Engineer. Skilled in designing, developing, and integrating enterprise-scale and public service software systems using Golang, Laravel, Python, and Vue.js. Strong track record in Microservices architecture, RESTful API Integration, High-Throughput Database Management, centralized authentication via Microsoft LDAP and OAuth / Social Auth, as well as automated CI/CD pipelines (GitHub Actions), Docker containerization, and Remote VPS Server administration.",
  },
  education: {
    degree: {
      id: "S1 Teknik Informatika",
      en: "Bachelor of Informatics Engineering (S1)",
    },
    institution: "Universitas Islam Riau (UIR)",
    location: "Pekanbaru, Riau",
    gpa: "3.51",
    focus: {
      id: "Rekayasa Perangkat Lunak, Sistem Informasi, Algoritma & Data Mining (NLP)",
      en: "Software Engineering, Information Systems, Algorithms & Data Mining (NLP)",
    },
  },
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: {
      id: "Bahasa Pemrograman",
      en: "Programming Languages",
    },
    items: ["PHP", "JavaScript", "Golang (Go)", "Python", "HTML5", "CSS3"],
  },
  {
    id: "frameworks",
    title: {
      id: "Framework & Library",
      en: "Frameworks & Libraries",
    },
    subGroups: [
      {
        label: { id: "Back-End", en: "Back-End" },
        items: ["Laravel", "CodeIgniter", "Node.js", "Golang", "Odoo ERP"],
      },
      {
        label: { id: "Front-End", en: "Front-End" },
        items: ["Vue.js", "React.js", "Next.js", "Bootstrap"],
      },
      {
        label: { id: "Mobile", en: "Mobile" },
        items: ["React Native (Android APK)"],
      },
    ],
  },
  {
    id: "databases",
    title: {
      id: "Basis Data & Penyimpanan",
      en: "Databases & Storage",
    },
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Object/Cloud Bucket Storage",
    ],
  },
  {
    id: "integrations",
    title: {
      id: "Integrasi & Layanan API",
      en: "API & System Integrations",
    },
    items: [
      "RESTful API Services",
      "Microservices Architecture",
      "WS PDDIKTI & Neo Feeder Integration",
      "Microsoft LDAP Authentication",
      "Telegram Bot API",
      "Quran REST API",
      "Media Sosial / OAuth",
    ],
  },
  {
    id: "devops",
    title: {
      id: "DevOps, CI/CD & Infrastruktur Server",
      en: "DevOps, CI/CD & Server Infrastructure",
    },
    items: [
      "GitHub Actions (CI/CD)",
      "CI/CD Pipeline Automation",
      "Remote Server VPS (Linux / SSH)",
      "Docker & Container Deployment",
      "Nginx / Apache Reverse Proxy",
      "Cloudflare (DNS, Proxy & SSL)",
      "GitHub / GitLab",
      "AWS S3 / Cloud Bucket Storage",
    ],
  },
  {
    id: "tools",
    title: {
      id: "Tools, Sistem & Aplikasi Akademik",
      en: "Tools & Academic Systems",
    },
    items: [
      "SLiMS (Senayan Library Management System)",
      "SISTER",
      "SIAKAD",
      "PIN Ijazah",
      "Tableau",
      "Jupyter Notebook / Scikit-Learn (NLP & Machine Learning)",
      "VS Code",
      "Bruno",
      "Postman",
    ],
  },
  {
    id: "competencies",
    title: {
      id: "Kompetensi Inti",
      en: "Core Competencies",
    },
    items: [
      "Full-Stack Web Development",
      "Back-End Core API Development",
      "Database Architecture & Optimization",
      "CI/CD Automation (GitHub Actions) & Remote VPS Management",
      "System Debugging & Testing",
      "Digital Transformation & Automated Workflows",
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "uib",
    role: {
      id: "Full Stack Programmer",
      en: "Full Stack Programmer",
    },
    organization: "Universitas Internasional Batam (UIB)",
    period: "2025 – 2026",
    type: { id: "Full-Time", en: "Full-Time" },
    location: "Batam",
    tech: [
      "Golang",
      "Laravel",
      "Next.js",
      "MySQL",
      "MongoDB",
      "Redis",
      "Microsoft LDAP",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "Remote Server VPS",
      "WS PDDIKTI",
    ],
    highlights: [
      {
        title: {
          id: "Pengembangan Back-End Core API MyPortal, Sim-ITC, Sim-Career, Dashboard Yudisium, Website Profil (Golang)",
          en: "Back-End Core API Development for MyPortal, Sim-ITC, Sim-Career, Graduation Dashboard & Profile Website (Golang)",
        },
        description: {
          id: "Merancang dan membangun core microservices API menggunakan Golang, MySQL, dan MongoDB sebagai fondasi utama MyPortal, Sim-ITC, Sim-Career, Dashboard Yudisium, dan Website Profil API untuk memproses pertukaran data performa tinggi (high-throughput) antar-portal dan aplikasi internal universitas.",
          en: "Architected and built core microservices APIs using Golang, MySQL, and MongoDB as the main backbone of MyPortal, Sim-ITC, Sim-Career, Graduation Dashboard, and Profile Website APIs for high-throughput data exchange across university portals and internal systems.",
        },
      },
      {
        title: {
          id: "Arsitektur & Pemeliharaan Ekosistem Web Akademik",
          en: "Academic Web Ecosystem Architecture & Maintenance",
        },
        description: {
          id: "Merancang, mendokumentasikan, dan merawat ekosistem modul web akademik internal secara end-to-end menggunakan kombinasi arsitektur modern berbasis Golang, Laravel, Next.js, MongoDB, dan Redis.",
          en: "Designed, documented, and maintained internal academic web modules end-to-end using a modern stack combining Golang, Laravel, Next.js, MongoDB, and Redis.",
        },
      },
      {
        title: {
          id: "Keamanan & Manajemen Penyimpanan Terpusat",
          en: "Centralized Security & Storage Management",
        },
        description: {
          id: "Mengimplementasikan sistem otentikasi tersentralisasi berbasis Microsoft LDAP dan mengintegrasikan manajemen penyimpanan file berbasis Object Bucket Storage pada platform pengarsipan digital (Paperbank).",
          en: "Implemented centralized authentication via Microsoft LDAP and integrated Object Bucket Storage file management into the digital archiving platform (Paperbank).",
        },
      },
      {
        title: {
          id: "Otomasi CI/CD (GitHub Actions) & Deployment Remote Server VPS",
          en: "CI/CD Automation (GitHub Actions) & Remote VPS Deployment",
        },
        description: {
          id: "Mengimplementasikan CI/CD pipeline berbasis GitHub Actions serta mengelola deployment aplikasi menggunakan Docker container dan administrasi Remote Server VPS (Linux/SSH & Nginx) untuk mengotomatiskan proses rilis dan efisiensi distribusi server.",
          en: "Implemented GitHub Actions CI/CD pipelines and managed containerized Docker deployments on Remote Linux VPS servers (SSH & Nginx) to automate releases and optimize server distribution.",
        },
      },
      {
        title: {
          id: "Integrasi & Otomatisasi Data Nasional (WS PDDIKTI)",
          en: "National Academic Data Integration (WS PDDIKTI)",
        },
        description: {
          id: "Mengembangkan modul integrasi pangkalan data perguruan tinggi berbasis WS PDDIKTI & Neo Feeder untuk mengotomatiskan sinkronisasi data civitas akademika secara real-time dan akurat.",
          en: "Developed higher-education database integration modules using WS PDDIKTI & Neo Feeder to automate real-time, accurate academic data synchronization.",
        },
      },
    ],
  },
  {
    id: "pemko-pku",
    role: {
      id: "Full Stack Programmer (Project-Based)",
      en: "Full Stack Programmer (Project-Based)",
    },
    organization: "Pemerintah Kota Pekanbaru",
    period: "2024 – 2025",
    type: { id: "Project-Based", en: "Project-Based" },
    location: "Pekanbaru",
    tech: ["Laravel", "React.js", "Python", "RESTful API", "GitHub Actions", "CI/CD", "Remote Server VPS", "MySQL"],
    highlights: [
      {
        title: {
          id: "Pengembangan Sistem Pelayanan Publik & DSS",
          en: "Public Service & Decision Support System (DSS) Development",
        },
        description: {
          id: "Mengembangkan aplikasi web sistem pendukung keputusan (Decision Support System) dan manajemen pelayanan publik menggunakan Laravel, React.js, dan Python untuk meningkatkan efisiensi operasional dan kualitas layanan instansi secara digital.",
          en: "Developed web-based Decision Support Systems (DSS) and public service management platforms using Laravel, React.js, and Python to improve operational efficiency and digital service quality.",
        },
      },
      {
        title: {
          id: "Arsitektur API, Otomasi CI/CD & Deployment Server",
          en: "API Architecture, CI/CD Automation & Server Deployment",
        },
        description: {
          id: "Merancang skema basis data relasional, membangun RESTful API, serta menyusun alur pengujian dan deployment otomatis melalui GitHub Actions (CI/CD) ke Remote Server VPS guna menjamin integritas data dan stabilitas rilis antar-modul.",
          en: "Designed relational database schemas, built RESTful APIs, and configured automated testing and deployment via GitHub Actions (CI/CD) to Remote VPS servers to ensure data integrity and reliable releases.",
        },
      },
      {
        title: {
          id: "Integrasi Script Python & Otomasi Data",
          en: "Python Scripting & Data Automation",
        },
        description: {
          id: "Menggunakan Python untuk pengolahan data otomatis dan pembuatan skrip analitis guna mendukung pengambilan keputusan berbasis data bagi staf instansi.",
          en: "Used Python for automated data processing and analytical scripting to support data-driven decision-making for municipal staff.",
        },
      },
      {
        title: {
          id: "Quality Assurance & Dokumentasi Teknis",
          en: "Quality Assurance & Technical Documentation",
        },
        description: {
          id: "Melakukan pengujian sistem (system testing) secara menyeluruh, identifikasi dan perbaikan bug, serta menyusun dokumentasi teknis dan panduan penggunaan aplikasi untuk mempermudah adopsi teknologi oleh staf instansi.",
          en: "Performed thorough system testing, bug resolution, and prepared technical documentation and user guides to ease software adoption across agency staff.",
        },
      },
    ],
  },
  {
    id: "akbid-sempena",
    role: {
      id: "Programmer & Pranata Komputer / Akademik",
      en: "Programmer & IT / Academic Systems Officer",
    },
    organization: "Akademi Kebidanan Sempena Negeri Pekanbaru",
    period: "2021 – 2023",
    type: { id: "Full-Time", en: "Full-Time" },
    location: "Pekanbaru",
    tech: [
      "CodeIgniter 4",
      "Telegram Bot API",
      "MySQL",
      "WS PDDIKTI",
      "SISTER",
      "SLiMS",
      "CI/CD",
    ],
    highlights: [
      {
        title: {
          id: "Analisis Kebutuhan Sistem & Perencanaan IT (System Analyst)",
          en: "System Requirement Analysis & IT Planning",
        },
        description: {
          id: "Melakukan analisis kebutuhan sistem (system requirement analysis), merancang alur kerja digitalisasi akademik, serta menyusun spesifikasi teknis untuk pengembangan aplikasi internal kampus.",
          en: "Conducted system requirement analysis, designed academic digitalization workflows, and authored technical specifications for internal campus applications.",
        },
      },
      {
        title: {
          id: "Pengembangan SIAKAD & Notifikasi Telegram API",
          en: "SIAKAD Development & Telegram API Notifications",
        },
        description: {
          id: "Mengembangkan Sistem Informasi Akademik (SIAKAD) dan membangun aplikasi pengumuman penilaian ujian berbasis CodeIgniter 4 yang terintegrasi otomatis dengan Telegram Bot API untuk distribusi nilai real-time.",
          en: "Developed the Academic Information System (SIAKAD) and a CodeIgniter 4 exam grading announcement portal automatically integrated with Telegram Bot API for real-time grade distribution.",
        },
      },
      {
        title: {
          id: "Manajemen CI/CD & Infrastruktur Remote Server / VPS",
          en: "CI/CD & Remote Server / VPS Infrastructure Management",
        },
        description: {
          id: "Mengelola administrasi server kampus dan Remote Server VPS (Linux/SSH), mengimplementasikan otomatisasi pemeliharaan kode (CI/CD), pemeliharaan basis data (MySQL), serta prosedur backup dan keamanan jaringan.",
          en: "Managed campus servers and Remote VPS infrastructure (Linux/SSH), automated code maintenance (CI/CD), MySQL database administration, backup routines, and network security.",
        },
      },
      {
        title: {
          id: "Manajemen Pelaporan Akademik Nasional (PDDIKTI)",
          en: "National Academic Reporting (PDDIKTI)",
        },
        description: {
          id: "Bertanggung jawab penuh atas pengelolaan data akademik, sinkronisasi database, dan pelaporan berkala pada portal nasional (WS PDDIKTI Feeder, SISTER, dan PIN Ijazah).",
          en: "Owned academic data management, database synchronization, and periodic reporting on national portals (WS PDDIKTI Feeder, SISTER, and PIN Ijazah).",
        },
      },
      {
        title: {
          id: "Digitalisasi Perpustakaan (SLiMS) & Operasional Akademik",
          en: "Library Digitalization (SLiMS) & Academic IT Support",
        },
        description: {
          id: "Mengonfigurasi dan melakukan kustomisasi sistem perpustakaan digital SLiMS, mengelola administrasi perkuliahan, serta memberikan dukungan teknis (IT Support) harian untuk operasional kampus.",
          en: "Configured and customized the SLiMS digital library system, supported lecture administration, and provided daily campus IT support.",
        },
      },
    ],
  },
  {
    id: "smk-5-agustus",
    role: {
      id: "Kepala IT dan Guru TIK",
      en: "Head of IT & ICT Teacher",
    },
    organization: "SMK 5 Agustus Pekanbaru",
    period: "2020 – 2021",
    type: { id: "Full-Time", en: "Full-Time" },
    location: "Pekanbaru",
    tech: ["CodeIgniter 3", "JIBAS", "LAN/Wi-Fi", "CBT Server", "CI/CD"],
    highlights: [
      {
        title: {
          id: "Pengembangan Sistem Akademik Terintegrasi (CodeIgniter & JIBAS)",
          en: "Integrated Academic System (CodeIgniter & JIBAS)",
        },
        description: {
          id: "Merancang dan mengembangkan aplikasi sistem informasi akademik berbasis CodeIgniter (CI3) yang terintegrasi langsung dengan platform JIBAS (Jaringan Informasi Bersama Antar Sekolah) untuk mengotomatiskan rekapitulasi data nilai, absensi, dan administrasi siswa secara efisien.",
          en: "Designed and developed a CodeIgniter 3 academic information system directly integrated with JIBAS to automate student grade recaps, attendance, and school administration.",
        },
      },
      {
        title: {
          id: "Manajemen Infrastruktur IT & Lab Komputer",
          en: "IT Infrastructure & Computer Lab Management",
        },
        description: {
          id: "Memimpin pengelolaan seluruh jaringan (LAN/Wi-Fi), server internal, serta perangkat keras/lunak di laboratorium komputer guna memastikan kelancaran dan kestabilan sistem selama operasional harian dan Ujian Berbasis Komputer (CBT).",
          en: "Led management of school-wide LAN/Wi-Fi networks, internal servers, and computer lab hardware/software for smooth daily operations and Computer-Based Tests (CBT).",
        },
      },
      {
        title: {
          id: "Otomasi Workflow & CI/CD Deployment",
          en: "Workflow Automation & CI/CD Deployment",
        },
        description: {
          id: "Mengintegrasikan proses pembaruan aplikasi dan otomatisasi deployment sederhana (CI/CD) untuk mempercepat alur pemeliharaan sistem sekolah.",
          en: "Integrated automated application updates and lightweight CI/CD deployments to speed up school system maintenance.",
        },
      },
      {
        title: {
          id: "Perencanaan Kurikulum & Pengajaran TIK",
          en: "ICT Curriculum Planning & Teaching",
        },
        description: {
          id: "Menyusun modul pembelajaran praktis dan mengajar mata pelajaran TIK/Komputer untuk meningkatkan kompetensi dan keterampilan teknis siswa di bidang teknologi informasi.",
          en: "Developed practical learning modules and taught ICT/Computer classes to build students' technical proficiency.",
        },
      },
      {
        title: {
          id: "Digitalisasi Administrasi & Support",
          en: "Administration Digitalization & IT Support",
        },
        description: {
          id: "Mengoptimalkan alur kerja administrasi sekolah berbasis IT serta melakukan troubleshooting jaringan dan sistem secara berkesinambungan untuk mendukung efisiensi kerja staf dan guru.",
          en: "Optimized IT-based school administrative workflows and provided ongoing network and system troubleshooting for staff and teachers.",
        },
      },
    ],
  },
  {
    id: "asisten-dosen-uir",
    role: {
      id: "Asisten Dosen",
      en: "Teaching Assistant (Lab Instructor)",
    },
    organization: "Universitas Islam Riau (UIR) Pekanbaru",
    period: "2019 – 2020",
    type: { id: "Akademik", en: "Academic" },
    location: "Pekanbaru",
    tech: ["Algorithms", "Data Structures", "Code Review", "Programming Lab"],
    highlights: [
      {
        title: {
          id: "Pengajaran & Instruktur Praktikum Laboratorium",
          en: "Computer Lab Instruction",
        },
        description: {
          id: "Memimpin dan mengajar sesi praktikum secara langsung di laboratorium komputer untuk mata kuliah Pemrograman dan Teknologi Informasi bagi mahasiswa Teknik Informatika.",
          en: "Led and instructed hands-on computer laboratory sessions for Programming and Information Technology courses for Informatics Engineering undergraduates.",
        },
      },
      {
        title: {
          id: "Pendampingan Logika Pemrograman & Algoritma",
          en: "Programming Logic & Algorithm Mentorship",
        },
        description: {
          id: "Membimbing mahasiswa dalam pemahaman logika algoritma, problem solving, struktur data, serta teknik debugging kode untuk menyelesaikan studi kasus pemrograman.",
          en: "Mentored students in algorithmic logic, problem solving, data structures, and debugging techniques for programming case studies.",
        },
      },
      {
        title: {
          id: "Evaluasi & Penilaian Tugas Teknis",
          en: "Technical Assignment Evaluation & Code Review",
        },
        description: {
          id: "Melakukan evaluasi, code review, dan penilaian terhadap tugas praktikum serta proyek pemrograman mahasiswa guna memastikan pemahaman konsep teknis secara menyeluruh.",
          en: "Evaluated, code-reviewed, and graded lab assignments and student programming projects to ensure thorough technical comprehension.",
        },
      },
      {
        title: {
          id: "Pengolahan Data & Administrasi Akademik",
          en: "Academic Data Processing & Administration",
        },
        description: {
          id: "Membantu dosen dalam penyusunan materi praktikum, pengolahan data nilai mahasiswa, serta pengarsipan dokumentasi kegiatan pembelajaran laboratorium.",
          en: "Assisted faculty with lab curriculum materials, student grade processing, and archiving laboratory teaching records.",
        },
      },
    ],
  },
  {
    id: "tensai-ns",
    role: {
      id: "Full Stack Programmer (Project-Based)",
      en: "Full Stack Programmer (Project-Based)",
    },
    organization: "PT. Tensai NS Teknologi Indonesia",
    period: "2018 – 2019",
    type: { id: "Project-Based", en: "Project-Based" },
    location: "Pekanbaru",
    tech: ["PHP", "JavaScript", "Python", "Sencha", "Bootstrap", "MySQL", "CI/CD"],
    highlights: [
      {
        title: {
          id: "Pengembangan & Kustomisasi Aplikasi Web",
          en: "Web Application Development & Customization",
        },
        description: {
          id: "Merancang, membangun, dan melakukan kustomisasi aplikasi web menggunakan PHP, JavaScript, HTML5/CSS3, Sencha, Python, dan MySQL sesuai requirements teknis dan kebutuhan bisnis klien.",
          en: "Designed, built, and customized web applications using PHP, JavaScript, HTML5/CSS3, Sencha, Python, and MySQL aligned with client business and technical requirements.",
        },
      },
      {
        title: {
          id: "Pemeliharaan Kode & Optimasi UI/UX",
          en: "Code Maintenance & UI/UX Optimization",
        },
        description: {
          id: "Melakukan code maintenance, perbaikan bug secara berkala, serta mengoptimalkan antarmuka (UI/UX) berbasis Bootstrap agar aplikasi responsif dan user-friendly di berbagai perangkat.",
          en: "Performed periodic code maintenance, bug fixing, and Bootstrap-based UI/UX optimization for responsive, user-friendly cross-device experiences.",
        },
      },
      {
        title: {
          id: "Optimasi Query & Performa Database",
          en: "Query & Database Performance Optimization",
        },
        description: {
          id: "Mengoptimalkan skema basis data dan query MySQL untuk meningkatkan kecepatan pemrosesan data serta efisiensi performa aplikasi.",
          en: "Optimized MySQL database schemas and queries to accelerate data processing and improve application performance.",
        },
      },
      {
        title: {
          id: "Testing, Bug Fixing & CI/CD Integration",
          en: "Testing, Bug Fixing & CI/CD Integration",
        },
        description: {
          id: "Menerapkan alur otomatisasi build/testing (CI/CD) serta debugging menyeluruh sebelum modul dideploy ke lingkungan produksi.",
          en: "Implemented automated build/testing workflows (CI/CD) and comprehensive debugging prior to production deployments.",
        },
      },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "manajement-barang-pos",
    title: {
      id: "Sistem Manajemen Barang & POS Terpadu (Personalia, Keuangan, Gudang & Kasir)",
      en: "Integrated Inventory & POS Management System (HR, Finance, Warehouse & Cashier)",
    },
    category: "pos",
    summary: {
      id: "Merancang dan membangun sistem operasional usaha terintegrasi berbasis web yang mencakup modul Personalia (HR), Keuangan & pembukuan arus kas, Manajemen Gudang & kontrol stok barang, transaksi Kasir (Point of Sale), manajemen hak akses pengguna, serta pelaporan bisnis terpusat.",
      en: "Designed and built an integrated web-based business operations platform encompassing Personnel/HR, Finance & cash-flow bookkeeping, Warehouse & stock control, Point of Sale (Cashier) transactions, role-based access control, and centralized business reporting.",
    },
    tech: ["PHP", "Laravel", "JavaScript", "MySQL", "RESTful API", "Docker", "GitHub Actions", "Remote Server VPS"],
    repoUrl: "https://github.com/jakfarshodiq230/manajement-sistem-barang-dan-post",
    isPrivateRepo: true,
  },
  {
    id: "hris-react-native",
    title: {
      id: "Aplikasi Mobile HRIS Karyawan (Android — React Native)",
      en: "Employee HRIS Mobile App (Android — React Native)",
    },
    category: "mobile",
    summary: {
      id: "Pengembangan aplikasi mobile Android (APK) Human Resource Information System (HRIS) karyawan berbasis React Native yang terintegrasi dengan RESTful API backend untuk manajemen kehadiran/absensi, data karyawan, pengajuan izin/cuti, serta pemantauan aktivitas kerja secara real-time.",
      en: "Development of an Android (APK) Human Resource Information System (HRIS) employee mobile app built with React Native and connected to backend RESTful APIs for attendance tracking, employee management, leave requests, and real-time activity monitoring.",
    },
    tech: ["React Native", "Android (APK)", "JavaScript", "TypeScript", "RESTful API", "GitHub Actions"],
    repoUrl: "https://github.com/jakfarshodiq230/hris-karyawan-react-native",
    isPrivateRepo: true,
  },
  {
    id: "odoo-msm",
    title: {
      id: "Sistem ERP Manajemen Usaha Mandiri (MSM — Odoo)",
      en: "Manajemen Usaha Mandiri (MSM) ERP System — Odoo",
    },
    category: "enterprise",
    summary: {
      id: "Pengembangan dan kustomisasi modul ERP berbasis Odoo (Python, XML/QWeb, PostgreSQL) untuk sistem Manajemen Usaha Mandiri (MSM) guna mendukung digitalisasi operasional, pengelolaan proses bisnis terpadu, serta pelaporan usaha secara terpusat.",
      en: "Development and customization of Odoo ERP modules (Python, XML/QWeb, PostgreSQL) for Manajemen Usaha Mandiri (MSM) to streamline business operations, integrated workflows, and centralized operational reporting.",
    },
    tech: ["Odoo ERP", "Python", "XML / QWeb", "PostgreSQL", "Docker", "GitHub Actions", "Remote Server VPS"],
    repoUrl: "https://github.com/jakfarshodiq230/Manajemen-Usaha-Mandiri-MSM",
    isPrivateRepo: true,
  },
  {
    id: "pos-sparepart",
    title: {
      id: "Sistem Point of Sale (POS) & Manajemen Gudang Spare Part Mobil",
      en: "Automotive Spare Parts POS & Warehouse Management System",
    },
    category: "pos",
    summary: {
      id: "Merancang dan membangun aplikasi POS berbasis web untuk operasional ritel spare part, mencakup manajemen transaksi penjualan, pencatatan Purchase Order (PO), Goods Receipt (GR), supplier, pengontrolan stok inventaris real-time, rekapitulasi laporan keuangan harian, serta deployment otomatis via GitHub Actions (CI/CD) ke Remote Server VPS dengan Docker & Cloudflare.",
      en: "Designed and built a web-based POS for automotive spare parts retail covering sales transactions, Purchase Orders (PO), Goods Receipts (GR), supplier records, real-time inventory control, daily financial reporting, and automated CI/CD deployment via GitHub Actions to a Remote VPS server with Docker & Cloudflare.",
    },
    tech: ["PHP", "Laravel", "Vue.js", "JavaScript", "Bootstrap", "MySQL", "GitHub Actions", "CI/CD", "Docker", "Remote Server VPS", "Cloudflare"],
  },
  {
    id: "pos-optik",
    title: {
      id: "Sistem Point of Sale (POS) & Manajemen Inventaris Optik",
      en: "Optical Retail POS & Inventory Management System",
    },
    category: "pos",
    summary: {
      id: "Merancang dan membangun aplikasi POS berbasis web untuk operasional ritel optik, mencakup manajemen transaksi penjualan, pencatatan resep kacamata/lensa pelanggan, pengontrolan stok inventaris real-time, rekapitulasi laporan keuangan harian, serta dikelola pada Remote Server VPS dengan otomasi CI/CD (GitHub Actions), Docker, dan Cloudflare.",
      en: "Designed and built a web-based POS for optical retail stores covering sales transactions, customer lens/eyewear prescriptions, real-time inventory tracking, daily financial recaps, and automated GitHub Actions (CI/CD) deployment on a Remote VPS server with Docker and Cloudflare.",
    },
    tech: ["PHP", "Laravel", "JavaScript", "Bootstrap", "MySQL", "GitHub Actions", "CI/CD", "Docker", "Remote Server VPS", "Cloudflare"],
  },
  {
    id: "ws-pddikti",
    title: {
      id: "WS PDDIKTI & Neo Feeder Integration",
      en: "WS PDDIKTI & Neo Feeder Integration",
    },
    category: "enterprise",
    summary: {
      id: "Sistem sinkronisasi pangkalan data perguruan tinggi dengan Web Services Neo Feeder Kemendikbud. Dilengkapi fitur otentikasi Microsoft LDAP dan Redis caching, serta layanan microservice RESTful API backend berperforma tinggi untuk pengelolaan data portal dan direktori berkas.",
      en: "Higher-education database synchronization system connected to Kemendikbud's Neo Feeder Web Services, featuring Microsoft LDAP authentication, Redis caching, and a high-performance RESTful backend API.",
    },
    tech: ["PHP", "Laravel", "JavaScript", "Redis", "LDAP", "Neo Feeder API", "Docker"],
  },
  {
    id: "api-myportal",
    title: {
      id: "API Services MyPortal",
      en: "API Services MyPortal",
    },
    category: "enterprise",
    summary: {
      id: "Layanan microservice RESTful API backend berperforma tinggi untuk pengelolaan data portal, otentikasi Microsoft LDAP, dan manajemen direktori penyimpanan berkas.",
      en: "High-performance backend RESTful microservice API for portal data management, Microsoft LDAP authentication, and bucket-based file storage.",
    },
    tech: ["Go (Golang)", "MongoDB", "Microsoft LDAP", "Bucket File"],
  },
  {
    id: "paperbank",
    title: {
      id: "Paperbank & Management File",
      en: "Paperbank & Management File",
    },
    category: "enterprise",
    summary: {
      id: "Sistem repositori dokumen digital perkantoran/akademik yang mengintegrasikan keamanan login SSO Microsoft LDAP dan penyimpanan cloud bucket.",
      en: "Office and academic digital document repository integrating Microsoft LDAP Single Sign-On (SSO) security and cloud bucket storage.",
    },
    tech: ["Laravel", "JavaScript", "LDAP", "Cloud Bucket Storage"],
  },
  {
    id: "bitas-q",
    title: {
      id: "Sistem BITAS-Q & SIM Tahfidz Al-Qur'an",
      en: "BITAS-Q & SIM Tahfidz Al-Qur'an",
    },
    category: "academic",
    summary: {
      id: "Aplikasi pengawasan program Bina Pribadi Islam, Tahfidz, Tahsin, dan Sertifikasi Al-Qur'an terintegrasi dengan API Quran Service.",
      en: "Monitoring application for Islamic personal mentoring, Tahfidz, Tahsin, and Qur'an certification programs integrated with the Quran REST API.",
    },
    tech: ["Laravel", "CodeIgniter 4", "Bootstrap", "Quran REST API"],
  },
  {
    id: "nlp-quran",
    title: {
      id: "Text Mining & NLP Al-Qur'an (Research Project)",
      en: "Text Mining & NLP Al-Qur'an (Research Project)",
    },
    category: "ai",
    summary: {
      id: "Sistem pengelompokan tematik Al-Qur'an (LSA & TF-IDF) dan perbaikan kata tidak baku otomatis menggunakan metode Levenshtein Distance.",
      en: "Thematic clustering system for Qur'anic texts (LSA & TF-IDF) with automatic non-standard word normalization using Levenshtein Distance.",
    },
    tech: ["Python", "Jupyter Notebook", "Scikit-Learn", "NLTK"],
  },
  {
    id: "dss-knn",
    title: {
      id: "Sistem Pendukung Keputusan (KNN Method)",
      en: "Decision Support System (KNN Method)",
    },
    category: "ai",
    summary: {
      id: "Aplikasi penentu penerima bantuan sosial/pangan non-tunai berbasis algoritma K-Nearest Neighbors untuk akurasi penyaluran.",
      en: "Application determining eligibility for non-cash food and social assistance programs powered by the K-Nearest Neighbors (KNN) algorithm.",
    },
    tech: ["PHP", "CodeIgniter", "JavaScript", "Bootstrap", "MySQL"],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "excel-office",
    title: "Pelatihan Office Management Application & Laporan Interaktif Microsoft Excel",
    category: { id: "Produktivitas", en: "Productivity" },
  },
  {
    id: "tableau-iot",
    title: "Belajar Dasar Visualisasi Data (Tableau) & Peran Internet of Things (IoT) untuk UMKM",
    category: { id: "Visualisasi Data & IoT", en: "Data & IoT" },
  },
  {
    id: "ai-trends",
    title: "The Future Trends of Artificial Intelligence Research in Indonesia",
    category: { id: "Riset AI", en: "AI Research" },
  },
  {
    id: "mendeley",
    title: "Pelatihan Manajemen Referensi Riset Menggunakan Mendeley",
    category: { id: "Metodologi Riset", en: "Research" },
  },
];

export const socialLinks: SocialLinkItem[] = [
  {
    id: "whatsapp",
    platform: "whatsapp",
    label: "WhatsApp",
    handle: "+62 812-6862-7460",
    href: "https://wa.me/6281268627460?text=Halo%20Jakfar%2C%20saya%20melihat%20CV%20Anda%20di%20jakfarshodiq230.github.io%20dan%20ingin%20berdiskusi.",
    actionText: { id: "Chat langsung", en: "Message directly" },
  },
  {
    id: "linkedin",
    platform: "linkedin",
    label: "LinkedIn",
    handle: "in/jakfarshodiq230",
    href: "https://www.linkedin.com/in/jakfarshodiq230",
    actionText: { id: "Terhubung di LinkedIn", en: "Connect on LinkedIn" },
  },
  {
    id: "github",
    platform: "github",
    label: "GitHub",
    handle: "@jakfarshodiq230",
    href: "https://github.com/jakfarshodiq230",
    actionText: { id: "Lihat repositori", en: "Explore repositories" },
  },
  {
    id: "email",
    platform: "email",
    label: "Email",
    handle: "jakfarshodiq230@gmail.com",
    href: "mailto:jakfarshodiq230@gmail.com?subject=Peluang%20Kerja%20%2F%20Kolaborasi%20-%20Jakfar%20Shodiq",
    actionText: { id: "Kirim email", en: "Send an email" },
  },
  // Tambah media sosial lain (Instagram, Telegram, X, YouTube) cukup uncomment di bawah:
  // {
  //   id: "instagram",
  //   platform: "instagram",
  //   label: "Instagram",
  //   handle: "@username_anda",
  //   href: "https://instagram.com/username_anda",
  //   actionText: { id: "Buka profil", en: "Open profile" },
  // },
  // {
  //   id: "telegram",
  //   platform: "telegram",
  //   label: "Telegram",
  //   handle: "@username_anda",
  //   href: "https://t.me/username_anda",
  //   actionText: { id: "Chat di Telegram", en: "Message on Telegram" },
  // },
];

/**
 * TAMBAH FORMAT / SECTION BARU DI SINI!
 * Cukup tambahkan objek baru ke array `extraSections` di bawah.
 * Format yang didukung: "bullets" | "paragraph" | "keyValue" | "entries"
 * Semua yang ditambahkan di sini akan OTOMATIS muncul di:
 * 1) Tampilan Website
 * 2) Tampilan Cetak CV (Print)
 * 3) File Download CV PDF (format ATS)
 *
 * Contoh penggunaan (tinggal uncomment & sesuaikan):
 * {
 *   id: "bahasa",
 *   format: "keyValue",
 *   title: { id: "Bahasa", en: "Languages" },
 *   items: [
 *     { label: { id: "Bahasa Indonesia", en: "Indonesian" }, value: { id: "Aktif (Penutur Asli)", en: "Native" } },
 *     { label: { id: "Bahasa Inggris", en: "English" }, value: { id: "Profesional Kerja", en: "Working Proficiency" } },
 *   ],
 * }
 */
export const extraSections: CustomSection[] = [];

export const uiCopy = {
  nav: {
    profile: { id: "Profil", en: "Profile" },
    skills: { id: "Keahlian", en: "Skills" },
    experience: { id: "Pengalaman", en: "Experience" },
    projects: { id: "Proyek", en: "Projects" },
    github: { id: "GitHub", en: "GitHub" },
    certifications: { id: "Sertifikat", en: "Certifications" },
    contact: { id: "Kontak", en: "Contact" },
  },
  actions: {
    downloadPdf: { id: "Unduh PDF (ATS)", en: "Download PDF (ATS)" },
    downloadingPdf: { id: "Menyiapkan PDF...", en: "Generating PDF..." },
    printCv: { id: "Cetak CV", en: "Print CV" },
    copyEmail: { id: "Salin email", en: "Copy email" },
    emailCopied: { id: "Email disalin", en: "Email copied" },
  },
  sections: {
    profile: { id: "Profil Personal", en: "Personal Profile" },
    education: { id: "Pendidikan", en: "Education" },
    skills: { id: "Keahlian Teknis", en: "Technical Skills" },
    experience: { id: "Pengalaman Kerja", en: "Work Experience" },
    projects: { id: "Proyek Mandiri", en: "Independent Projects" },
    certifications: { id: "Sertifikat & Pelatihan", en: "Certifications & Training" },
    contact: { id: "Kontak", en: "Contact" },
  },
  atsHeadings: {
    profile: { id: "PROFIL PERSONAL", en: "PERSONAL PROFILE" },
    skills: { id: "KEAHLIHAN TEKNIS", en: "TECHNICAL SKILLS" },
    experience: { id: "PENGALAMAN KERJA", en: "WORK EXPERIENCE" },
    projects: { id: "PROYEK MANDIRI", en: "INDEPENDENT PROJECTS" },
    certifications: { id: "SERTIFIKAT & PELATIHAN", en: "CERTIFICATIONS & TRAINING" },
  },
  projectFilters: {
    all: { id: "Semua", en: "All" },
    enterprise: { id: "Enterprise & API", en: "Enterprise & API" },
    mobile: { id: "Mobile (Android)", en: "Mobile (Android)" },
    pos: { id: "POS & Ritel", en: "POS & Retail" },
    academic: { id: "Akademik & Islami", en: "Academic & Islamic" },
    ai: { id: "AI & Data", en: "AI & Data" },
  },
};
