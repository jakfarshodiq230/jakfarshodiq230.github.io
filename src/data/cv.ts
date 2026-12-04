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

export type ProjectCategory = "all" | "enterprise" | "pos" | "academic" | "ai";

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  summary: LocalizedText;
  tech: string[];
  highlightMetric?: LocalizedText;
}

export interface SkillGroup {
  id: string;
  icon: "code" | "server" | "layout" | "database" | "network" | "wrench";
  title: LocalizedText;
  items: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  category: LocalizedText;
}

export const profile = {
  name: "Jakfar Shodiq",
  monogram: "JS",
  role: {
    id: "Full Stack Software Engineer",
    en: "Full Stack Software Engineer",
  },
  availability: {
    id: "Terbuka untuk peluang & kolaborasi proyek",
    en: "Open to opportunities & engineering collaborations",
  },
  location: "Pekanbaru, Riau, Indonesia",
  phone: "+62 812-6862-7460",
  phoneHref: "https://wa.me/6281268627460",
  email: "jakfarshodiq230@gmail.com",
  github: "https://github.com/jakfarshodiq230",
  githubHandle: "github.com/jakfarshodiq230",
  linkedin: "https://www.linkedin.com/in/jakfarshodiq230",
  linkedinHandle: "linkedin.com/in/jakfarshodiq230",
  cvPdfPath: "/cv-jakfar-shodiq.pdf",
  summary: {
    id: "Lulusan S1 Teknik Informatika Universitas Islam Riau (IPK 3.51) dengan pengalaman lebih dari 6 tahun sebagai Full Stack Software Engineer. Terampil merancang, mengembangkan, dan mengintegrasikan sistem perangkat lunak skala enterprise dan pelayanan publik menggunakan Golang, Laravel, Python, dan Vue.js. Memiliki rekam jejak kuat dalam arsitektur Microservices, RESTful API Integration, High-Throughput Database Management, serta otentikasi terpusat berbasis Microsoft LDAP maupun OAuth / Social Auth.",
    en: "Informatics Engineering graduate from Universitas Islam Riau (GPA 3.51) with over 6 years of experience as a Full Stack Software Engineer. Skilled in architecting, developing, and integrating enterprise-scale and public service software systems using Golang, Laravel, Python, and Vue.js. Proven track record in Microservices architecture, RESTful API integration, high-throughput database management, and centralized authentication via Microsoft LDAP and OAuth / Social Auth.",
  },
  heroTagline: {
    id: "Merancang arsitektur backend performa tinggi, ekosistem microservices, dan aplikasi web modern untuk skala enterprise serta pelayanan publik.",
    en: "Engineering high-throughput backend architectures, microservices ecosystems, and modern web applications for enterprise and public service platforms.",
  },
  stats: [
    {
      value: "6+",
      label: { id: "Tahun Pengalaman", en: "Years Experience" },
    },
    {
      value: "6",
      label: { id: "Instansi & Perusahaan", en: "Organizations" },
    },
    {
      value: "8+",
      label: { id: "Proyek Unggulan", en: "Featured Projects" },
    },
    {
      value: "3.51",
      label: { id: "IPK S1 Informatika", en: "Informatics GPA" },
    },
  ],
  education: {
    degree: {
      id: "S1 Teknik Informatika",
      en: "Bachelor of Informatics Engineering (S.Kom)",
    },
    institution: "Universitas Islam Riau (UIR)",
    location: "Pekanbaru, Riau",
    gpa: "3.51 / 4.00",
    focus: {
      id: "Rekayasa Perangkat Lunak, Sistem Informasi, Algoritma & Data Mining (NLP)",
      en: "Software Engineering, Information Systems, Algorithms & Data Mining (NLP)",
    },
  },
  coreCompetencies: [
    {
      id: "Full-Stack Web Development",
      en: "Full-Stack Web Development",
    },
    {
      id: "Back-End Core API Development",
      en: "Back-End Core API Development",
    },
    {
      id: "Database Architecture & Optimization",
      en: "Database Architecture & Optimization",
    },
    {
      id: "System Debugging & Testing",
      en: "System Debugging & Testing",
    },
    {
      id: "Digital Transformation & Automated Workflows",
      en: "Digital Transformation & Automated Workflows",
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    icon: "code",
    title: {
      id: "Bahasa Pemrograman",
      en: "Programming Languages",
    },
    items: ["Golang (Go)", "PHP", "JavaScript", "Python", "HTML5", "CSS3"],
  },
  {
    id: "backend",
    icon: "server",
    title: {
      id: "Back-End Framework",
      en: "Back-End Frameworks",
    },
    items: ["Golang", "Laravel", "CodeIgniter (CI3 & CI4)", "Node.js"],
  },
  {
    id: "frontend",
    icon: "layout",
    title: {
      id: "Front-End Framework",
      en: "Front-End Frameworks",
    },
    items: ["Vue.js", "React.js", "Next.js", "Bootstrap"],
  },
  {
    id: "databases",
    icon: "database",
    title: {
      id: "Basis Data & Penyimpanan",
      en: "Databases & Storage",
    },
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Object / Cloud Bucket Storage",
      "AWS S3",
    ],
  },
  {
    id: "integrations",
    icon: "network",
    title: {
      id: "Integrasi & Layanan API",
      en: "API & System Integrations",
    },
    items: [
      "RESTful API Services",
      "Microservices Architecture",
      "WS PDDIKTI & Neo Feeder",
      "Microsoft LDAP SSO",
      "OAuth / Social Auth",
      "Telegram Bot API",
      "Quran REST API",
    ],
  },
  {
    id: "tools",
    icon: "wrench",
    title: {
      id: "DevOps, Tools & Sistem Akademik",
      en: "DevOps, Tools & Academic Systems",
    },
    items: [
      "Docker",
      "CI/CD Pipelines",
      "GitHub / GitLab",
      "Nginx / Apache",
      "SIAKAD & SISTER",
      "SLiMS & PIN Ijazah",
      "Tableau",
      "Jupyter / Scikit-Learn (NLP & ML)",
      "Bruno & Postman",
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
    location: "Batam / Remote",
    tech: [
      "Golang",
      "Laravel",
      "Next.js",
      "MySQL",
      "MongoDB",
      "Redis",
      "Microsoft LDAP",
      "Docker",
      "WS PDDIKTI",
    ],
    highlights: [
      {
        title: {
          id: "Pengembangan Back-End Core API MyPortal, Sim-ITC, Sim-Career, Dashboard Yudisium & Website Profil (Golang)",
          en: "Back-End Core API Development for MyPortal, Sim-ITC, Sim-Career, Graduation Dashboard & Profile Website (Golang)",
        },
        description: {
          id: "Merancang dan membangun core microservices API menggunakan Golang, MySQL, dan MongoDB sebagai fondasi utama untuk memproses pertukaran data performa tinggi (high-throughput) antar-portal dan aplikasi internal universitas.",
          en: "Architected and built core microservices APIs using Golang, MySQL, and MongoDB as the primary backbone for high-throughput data exchange across university portals and internal applications.",
        },
      },
      {
        title: {
          id: "Arsitektur & Pemeliharaan Ekosistem Web Akademik",
          en: "Academic Web Ecosystem Architecture & Maintenance",
        },
        description: {
          id: "Merancang, mendokumentasikan, dan merawat ekosistem modul web akademik internal secara end-to-end menggunakan arsitektur modern berbasis Golang, Laravel, Next.js, MongoDB, dan Redis.",
          en: "Designed, documented, and maintained internal academic web modules end-to-end using a modern stack combining Golang, Laravel, Next.js, MongoDB, and Redis.",
        },
      },
      {
        title: {
          id: "Keamanan & Manajemen Penyimpanan Terpusat",
          en: "Centralized Security & Storage Management",
        },
        description: {
          id: "Mengimplementasikan otentikasi tersentralisasi berbasis Microsoft LDAP serta mengintegrasikan manajemen penyimpanan file berbasis Object Bucket Storage pada platform pengarsipan digital (Paperbank).",
          en: "Implemented centralized authentication with Microsoft LDAP and integrated Object Bucket Storage file management into the university's digital archiving platform (Paperbank).",
        },
      },
      {
        title: {
          id: "Otomasi CI/CD & Deployment",
          en: "CI/CD Automation & Containerized Deployment",
        },
        description: {
          id: "Mengimplementasikan CI/CD pipeline dan mengelola deployment aplikasi berbasis Docker container untuk mengotomatiskan proses rilis serta efisiensi distribusi server.",
          en: "Built CI/CD pipelines and managed Docker container deployments to automate release workflows and optimize server distribution.",
        },
      },
      {
        title: {
          id: "Integrasi & Otomatisasi Data Nasional (WS PDDIKTI)",
          en: "National Academic Data Integration (WS PDDIKTI)",
        },
        description: {
          id: "Mengembangkan modul integrasi pangkalan data perguruan tinggi berbasis WS PDDIKTI & Neo Feeder untuk mengotomatiskan sinkronisasi data civitas akademika secara real-time dan akurat.",
          en: "Developed higher-education database synchronization modules using WS PDDIKTI & Neo Feeder to automate real-time, accurate academic data reporting.",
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
    location: "Pekanbaru, Riau",
    tech: ["Laravel", "React.js", "Python", "RESTful API", "CI/CD", "MySQL"],
    highlights: [
      {
        title: {
          id: "Pengembangan Sistem Pelayanan Publik & DSS",
          en: "Public Service & Decision Support System (DSS) Development",
        },
        description: {
          id: "Mengembangkan aplikasi web sistem pendukung keputusan (Decision Support System) dan manajemen pelayanan publik menggunakan Laravel, React.js, dan Python untuk meningkatkan efisiensi operasional instansi.",
          en: "Built web-based Decision Support Systems (DSS) and public service management platforms using Laravel, React.js, and Python to streamline agency operations.",
        },
      },
      {
        title: {
          id: "Arsitektur API & Otomasi CI/CD",
          en: "API Architecture & CI/CD Automation",
        },
        description: {
          id: "Merancang skema basis data relasional, membangun RESTful API, serta menyusun alur pengujian dan pembaruan kode otomatis melalui CI/CD pipeline guna menjamin integritas data antar-modul.",
          en: "Designed relational database schemas, built RESTful APIs, and established automated testing and deployment pipelines to ensure cross-module data integrity.",
        },
      },
      {
        title: {
          id: "Integrasi Script Python & Otomasi Data",
          en: "Python Scripting & Data Automation",
        },
        description: {
          id: "Menggunakan Python untuk pengolahan data otomatis dan pembuatan skrip analitis guna mendukung pengambilan keputusan berbasis data bagi staf instansi.",
          en: "Leveraged Python for automated data processing and analytical scripting to empower data-driven decision-making for municipal staff.",
        },
      },
      {
        title: {
          id: "Quality Assurance & Dokumentasi Teknis",
          en: "Quality Assurance & Technical Documentation",
        },
        description: {
          id: "Melakukan pengujian sistem menyeluruh, identifikasi dan perbaikan bug, serta menyusun dokumentasi teknis dan panduan penggunaan untuk mempermudah adopsi oleh pengguna.",
          en: "Conducted end-to-end system testing, resolved defects, and authored comprehensive technical documentation and user manuals for smooth adoption.",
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
    location: "Pekanbaru, Riau",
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
          en: "Systems Analysis & IT Planning",
        },
        description: {
          id: "Melakukan analisis kebutuhan sistem, merancang alur kerja digitalisasi akademik, serta menyusun spesifikasi teknis untuk pengembangan aplikasi internal kampus.",
          en: "Conducted system requirement analysis, designed academic digitalization workflows, and authored technical specifications for internal campus apps.",
        },
      },
      {
        title: {
          id: "Pengembangan SIAKAD & Notifikasi Telegram API",
          en: "SIAKAD Development & Telegram API Notifications",
        },
        description: {
          id: "Mengembangkan Sistem Informasi Akademik (SIAKAD) dan membangun aplikasi pengumuman penilaian ujian berbasis CodeIgniter 4 yang terintegrasi otomatis dengan Telegram Bot API untuk distribusi nilai real-time.",
          en: "Developed the Academic Information System (SIAKAD) and a CodeIgniter 4 exam results portal integrated with Telegram Bot API for real-time grade notifications.",
        },
      },
      {
        title: {
          id: "Manajemen CI/CD & Infrastruktur Server",
          en: "CI/CD & Campus Server Infrastructure",
        },
        description: {
          id: "Mengelola administrasi server kampus, otomatisasi pemeliharaan kode (CI/CD), pemeliharaan basis data MySQL, serta prosedur backup dan keamanan jaringan.",
          en: "Administered campus servers, automated code deployments (CI/CD), maintained MySQL databases, and enforced backup and network security protocols.",
        },
      },
      {
        title: {
          id: "Manajemen Pelaporan Akademik Nasional (PDDIKTI)",
          en: "National Academic Reporting (PDDIKTI)",
        },
        description: {
          id: "Bertanggung jawab penuh atas pengelolaan data akademik, sinkronisasi database, dan pelaporan berkala pada portal nasional (WS PDDIKTI Feeder, SISTER, dan PIN Ijazah).",
          en: "Owned full academic data governance, database synchronization, and periodic reporting across national portals (WS PDDIKTI Feeder, SISTER, and PIN Ijazah).",
        },
      },
      {
        title: {
          id: "Digitalisasi Perpustakaan (SLiMS) & Operasional Akademik",
          en: "Library Digitalization (SLiMS) & Academic IT Operations",
        },
        description: {
          id: "Mengonfigurasi dan mengustomisasi sistem perpustakaan digital SLiMS, mengelola administrasi perkuliahan, serta memberikan dukungan IT harian.",
          en: "Configured and customized the SLiMS digital library system, supported academic administration, and delivered daily campus IT support.",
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
    location: "Pekanbaru, Riau",
    tech: ["CodeIgniter 3", "JIBAS", "LAN/Wi-Fi", "CBT Server", "CI/CD"],
    highlights: [
      {
        title: {
          id: "Pengembangan Sistem Akademik Terintegrasi (CodeIgniter & JIBAS)",
          en: "Integrated Academic System (CodeIgniter & JIBAS)",
        },
        description: {
          id: "Merancang dan mengembangkan sistem informasi akademik berbasis CodeIgniter 3 yang terintegrasi langsung dengan platform JIBAS untuk mengotomatiskan rekapitulasi nilai, absensi, dan administrasi siswa.",
          en: "Built a CodeIgniter 3 academic information system directly integrated with JIBAS to automate grade recaps, attendance, and student administration.",
        },
      },
      {
        title: {
          id: "Manajemen Infrastruktur IT & Lab Komputer",
          en: "IT Infrastructure & Computer Lab Management",
        },
        description: {
          id: "Memimpin pengelolaan jaringan (LAN/Wi-Fi), server internal, serta perangkat keras/lunak lab komputer untuk kelancaran operasional harian dan Ujian Berbasis Komputer (CBT).",
          en: "Led school-wide LAN/Wi-Fi networking, internal servers, and computer laboratory operations ensuring zero-downtime Computer-Based Tests (CBT).",
        },
      },
      {
        title: {
          id: "Otomasi Workflow & CI/CD Deployment",
          en: "Workflow Automation & CI/CD Deployment",
        },
        description: {
          id: "Mengintegrasikan pembaruan aplikasi dan otomatisasi deployment sederhana (CI/CD) guna mempercepat alur pemeliharaan sistem sekolah.",
          en: "Implemented streamlined CI/CD deployment workflows to accelerate maintenance and updates of school software systems.",
        },
      },
      {
        title: {
          id: "Perencanaan Kurikulum & Pengajaran TIK",
          en: "ICT Curriculum Design & Teaching",
        },
        description: {
          id: "Menyusun modul pembelajaran praktis dan mengajar mata pelajaran TIK/Komputer guna meningkatkan keterampilan teknis siswa di bidang teknologi informasi.",
          en: "Created hands-on learning modules and taught ICT/Computer courses to strengthen students' practical technology competencies.",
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
    location: "Pekanbaru, Riau",
    tech: ["Algorithms", "Data Structures", "Code Review", "Programming Lab"],
    highlights: [
      {
        title: {
          id: "Pengajaran & Instruktur Praktikum Laboratorium",
          en: "Computer Lab Instruction",
        },
        description: {
          id: "Memimpin dan mengajar sesi praktikum langsung di laboratorium komputer untuk mata kuliah Pemrograman dan Teknologi Informasi bagi mahasiswa Teknik Informatika.",
          en: "Led and instructed hands-on programming and information technology laboratory sessions for undergraduate Informatics Engineering students.",
        },
      },
      {
        title: {
          id: "Pendampingan Logika Pemrograman & Algoritma",
          en: "Algorithm & Debugging Mentorship",
        },
        description: {
          id: "Membimbing mahasiswa dalam pemahaman logika algoritma, problem solving, struktur data, serta teknik debugging kode.",
          en: "Mentored students on algorithmic thinking, problem-solving, data structures, and systematic code debugging.",
        },
      },
      {
        title: {
          id: "Evaluasi, Code Review & Administrasi Akademik",
          en: "Code Review, Evaluation & Academic Administration",
        },
        description: {
          id: "Melakukan evaluasi, code review, penilaian proyek praktikum, serta membantu dosen dalam penyusunan materi dan pengolahan nilai mahasiswa.",
          en: "Conducted code reviews, graded practical assignments and projects, and assisted faculty with lab curriculum materials and grade administration.",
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
    location: "Pekanbaru, Riau",
    tech: ["PHP", "JavaScript", "Python", "Sencha", "Bootstrap", "MySQL", "CI/CD"],
    highlights: [
      {
        title: {
          id: "Pengembangan & Kustomisasi Aplikasi Web",
          en: "Web Application Development & Customization",
        },
        description: {
          id: "Merancang, membangun, dan mengustomisasi aplikasi web menggunakan PHP, JavaScript, HTML5/CSS3, Sencha, Python, dan MySQL sesuai kebutuhan bisnis klien.",
          en: "Designed, developed, and customized client web applications using PHP, JavaScript, HTML5/CSS3, Sencha, Python, and MySQL.",
        },
      },
      {
        title: {
          id: "Optimasi Query Database & UI/UX",
          en: "Database Query & UI/UX Optimization",
        },
        description: {
          id: "Mengoptimalkan skema basis data dan query MySQL untuk kecepatan pemrosesan data serta menyempurnakan antarmuka responsif berbasis Bootstrap.",
          en: "Tuned MySQL database schemas and queries for faster throughput while refining responsive Bootstrap-based user interfaces.",
        },
      },
      {
        title: {
          id: "Testing, Bug Fixing & CI/CD Integration",
          en: "Testing, Bug Fixing & CI/CD Integration",
        },
        description: {
          id: "Menerapkan alur otomatisasi build/testing (CI/CD) serta debugging menyeluruh sebelum modul dirilis ke lingkungan produksi.",
          en: "Established automated build/testing (CI/CD) routines and performed thorough debugging prior to production releases.",
        },
      },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "api-myportal",
    title: {
      id: "API Services MyPortal",
      en: "MyPortal Core API Services",
    },
    category: "enterprise",
    highlightMetric: {
      id: "High-Throughput Go Microservice",
      en: "High-Throughput Go Microservice",
    },
    summary: {
      id: "Layanan microservice RESTful API backend berperforma tinggi untuk pengelolaan data portal universitas, otentikasi terpusat Microsoft LDAP, dan manajemen direktori penyimpanan berkas berbasis bucket.",
      en: "High-performance backend RESTful microservice API managing university portal data exchange, centralized Microsoft LDAP authentication, and bucket-backed file directory storage.",
    },
    tech: ["Golang", "MongoDB", "Microsoft LDAP", "Bucket Storage"],
  },
  {
    id: "ws-pddikti",
    title: {
      id: "WS PDDIKTI & Neo Feeder Integration",
      en: "WS PDDIKTI & Neo Feeder Integration",
    },
    category: "enterprise",
    highlightMetric: {
      id: "Real-Time Kemendikbud Sync",
      en: "Real-Time National Data Sync",
    },
    summary: {
      id: "Sistem sinkronisasi pangkalan data perguruan tinggi dengan Web Services Neo Feeder Kemendikbud, dilengkapi otentikasi Microsoft LDAP, caching Redis, serta arsitektur RESTful API berbasis container Docker.",
      en: "Higher-education database synchronization platform connected to Kemendikbud's Neo Feeder Web Services, featuring Microsoft LDAP SSO, Redis caching, and containerized Docker deployment.",
    },
    tech: ["PHP", "Laravel", "JavaScript", "Redis", "LDAP", "Neo Feeder API", "Docker"],
  },
  {
    id: "paperbank",
    title: {
      id: "Paperbank & Management File",
      en: "Paperbank Digital Document Repository",
    },
    category: "enterprise",
    highlightMetric: {
      id: "SSO LDAP + Cloud Bucket",
      en: "SSO LDAP + Cloud Bucket",
    },
    summary: {
      id: "Sistem repositori dokumen digital perkantoran dan akademik yang mengintegrasikan keamanan login Single Sign-On (SSO) Microsoft LDAP dan manajemen penyimpanan Cloud Bucket Storage.",
      en: "Enterprise and academic digital document repository integrating Microsoft LDAP Single Sign-On (SSO) security with scalable Cloud Bucket Storage.",
    },
    tech: ["Laravel", "JavaScript", "Microsoft LDAP", "Cloud Bucket Storage"],
  },
  {
    id: "pos-sparepart",
    title: {
      id: "Sistem POS & Manajemen Gudang Spare Part Mobil",
      en: "Automotive Spare Parts POS & Warehouse System",
    },
    category: "pos",
    highlightMetric: {
      id: "PO, GR & Real-Time Inventory",
      en: "PO, GR & Real-Time Inventory",
    },
    summary: {
      id: "Aplikasi Point of Sale (POS) dan manajemen gudang berbasis web untuk ritel spare part mobil, mencakup transaksi penjualan, Purchase Order (PO), Goods Receipt (GR), manajemen supplier, kontrol stok real-time, serta rekap laporan keuangan harian.",
      en: "Web-based POS and warehouse management suite for automotive spare parts retail, covering sales transactions, Purchase Orders (PO), Goods Receipts (GR), supplier tracking, real-time inventory control, and daily financial reporting.",
    },
    tech: ["PHP", "Laravel", "Vue.js", "Bootstrap", "MySQL", "Docker", "VPS", "Cloudflare"],
  },
  {
    id: "pos-optik",
    title: {
      id: "Sistem POS & Manajemen Inventaris Optik",
      en: "Optical Retail POS & Inventory System",
    },
    category: "pos",
    highlightMetric: {
      id: "Prescription & Stock Tracking",
      en: "Prescription & Stock Tracking",
    },
    summary: {
      id: "Aplikasi POS berbasis web untuk operasional ritel optik yang menangani transaksi penjualan, pencatatan resep kacamata/lensa pelanggan, pengontrolan stok inventaris real-time, serta rekapitulasi laporan keuangan harian.",
      en: "Web-based POS tailored for optical retail stores, managing customer lens/eyewear prescriptions, sales workflows, real-time stock control, and automated daily revenue summaries.",
    },
    tech: ["PHP", "Laravel", "JavaScript", "Bootstrap", "MySQL", "Docker", "VPS", "Cloudflare"],
  },
  {
    id: "bitas-q",
    title: {
      id: "Sistem BITAS-Q & SIM Tahfidz Al-Qur'an",
      en: "BITAS-Q & Tahfidz Al-Qur'an Management System",
    },
    category: "academic",
    highlightMetric: {
      id: "Quran REST API Integration",
      en: "Quran REST API Integration",
    },
    summary: {
      id: "Aplikasi pengawasan dan manajemen program Bina Pribadi Islam, Tahfidz, Tahsin, serta Sertifikasi Al-Qur'an yang terintegrasi secara langsung dengan layanan Quran REST API.",
      en: "Monitoring and management platform for Islamic personal mentoring, Tahfidz, Tahsin, and Qur'an certification programs directly integrated with the Quran REST API.",
    },
    tech: ["Laravel", "CodeIgniter 4", "Bootstrap", "Quran REST API"],
  },
  {
    id: "nlp-quran",
    title: {
      id: "Text Mining & NLP Al-Qur'an (Research Project)",
      en: "Al-Qur'an Text Mining & NLP (Research Project)",
    },
    category: "ai",
    highlightMetric: {
      id: "LSA, TF-IDF & Levenshtein",
      en: "LSA, TF-IDF & Levenshtein",
    },
    summary: {
      id: "Sistem pengelompokan tematik teks Al-Qur'an berbasis Latent Semantic Analysis (LSA) & TF-IDF serta perbaikan kata tidak baku otomatis menggunakan metode Levenshtein Distance.",
      en: "Thematic clustering system for Qur'anic texts powered by Latent Semantic Analysis (LSA) & TF-IDF, paired with automatic spelling normalization using Levenshtein Distance.",
    },
    tech: ["Python", "Jupyter Notebook", "Scikit-Learn", "NLTK"],
  },
  {
    id: "dss-knn",
    title: {
      id: "Sistem Pendukung Keputusan (Metode KNN)",
      en: "Social Aid Decision Support System (KNN Method)",
    },
    category: "ai",
    highlightMetric: {
      id: "K-Nearest Neighbors Classifier",
      en: "K-Nearest Neighbors Classifier",
    },
    summary: {
      id: "Aplikasi penentu kelayakan penerima bantuan sosial/pangan non-tunai berbasis algoritma K-Nearest Neighbors (KNN) untuk meningkatkan akurasi dan objektivitas penyaluran bantuan.",
      en: "Decision support application determining eligibility for non-cash food and social assistance programs using the K-Nearest Neighbors (KNN) algorithm for accurate distribution.",
    },
    tech: ["PHP", "CodeIgniter", "JavaScript", "Bootstrap", "MySQL"],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "excel-office",
    title: "Pelatihan Office Management Application & Laporan Interaktif Microsoft Excel",
    category: { id: "Produktivitas & Pelaporan", en: "Productivity & Reporting" },
  },
  {
    id: "tableau-iot",
    title: "Belajar Dasar Visualisasi Data (Tableau) & Peran Internet of Things (IoT) untuk UMKM",
    category: { id: "Visualisasi Data & IoT", en: "Data Visualization & IoT" },
  },
  {
    id: "ai-trends",
    title: "The Future Trends of Artificial Intelligence Research in Indonesia",
    category: { id: "Riset Kecerdasan Buatan", en: "AI Research" },
  },
  {
    id: "mendeley",
    title: "Pelatihan Manajemen Referensi Riset Menggunakan Mendeley",
    category: { id: "Metodologi Riset", en: "Research Methodology" },
  },
];

export const uiCopy = {
  nav: {
    about: { id: "Tentang", en: "About" },
    skills: { id: "Keahlian", en: "Skills" },
    experience: { id: "Pengalaman", en: "Experience" },
    projects: { id: "Proyek", en: "Projects" },
    certifications: { id: "Sertifikat", en: "Certifications" },
    contact: { id: "Kontak", en: "Contact" },
    downloadCv: { id: "Unduh CV", en: "Download CV" },
  },
  hero: {
    primaryCta: { id: "Unduh CV (PDF)", en: "Download CV (PDF)" },
    secondaryCta: { id: "Hubungi Saya", en: "Contact Me" },
    printCta: { id: "Cetak CV", en: "Print CV" },
    terminalTitle: { id: "engineer-profile.json", en: "engineer-profile.json" },
  },
  sections: {
    aboutBadge: { id: "Profil & Pendidikan", en: "Profile & Education" },
    aboutTitle: { id: "Tentang Saya", en: "About Me" },
    educationTitle: { id: "Pendidikan Formal", en: "Education" },
    competenciesTitle: { id: "Kompetensi Inti", en: "Core Competencies" },

    skillsBadge: { id: "Stack Teknologi", en: "Tech Stack" },
    skillsTitle: { id: "Keahlian Teknis", en: "Technical Skills" },
    skillsSubtitle: {
      id: "Kombinasi backend performa tinggi, frontend modern, manajemen basis data, hingga integrasi sistem skala nasional.",
      en: "Combining high-performance backends, modern frontends, database architecture, and national-scale system integrations.",
    },

    expBadge: { id: "Perjalanan Karier", en: "Career Journey" },
    expTitle: { id: "Pengalaman Kerja", en: "Work Experience" },
    expSubtitle: {
      id: "Rekam jejak lebih dari 6 tahun membangun aplikasi enterprise, pemerintahan, institusi pendidikan, hingga pengajaran.",
      en: "Over 6 years delivering enterprise platforms, public-sector systems, higher-education ecosystems, and technical instruction.",
    },

    projBadge: { id: "Portofolio Pilihan", en: "Selected Works" },
    projTitle: { id: "Proyek Mandiri & Implementasi", en: "Independent Projects" },
    projSubtitle: {
      id: "Solusi perangkat lunak nyata dari microservices Golang, integrasi PDDIKTI, sistem POS ritel, hingga riset NLP.",
      en: "Production software spanning Golang microservices, PDDIKTI integrations, retail POS suites, and NLP research.",
    },

    certBadge: { id: "Pengembangan Diri", en: "Continuous Learning" },
    certTitle: { id: "Sertifikat & Pelatihan", en: "Certifications & Training" },

    contactBadge: { id: "Mari Terhubung", en: "Let's Connect" },
    contactTitle: {
      id: "Siap Berkolaborasi untuk Sistem Anda Berikutnya?",
      en: "Ready to Build Your Next System Together?",
    },
    contactSubtitle: {
      id: "Tersedia untuk peran Full Stack / Backend Engineer, konsultasi arsitektur sistem, maupun proyek pengembangan aplikasi.",
      en: "Available for Full Stack / Backend Engineer roles, system architecture consulting, and end-to-end software delivery.",
    },
    copyEmail: { id: "Salin Email", en: "Copy Email" },
    emailCopied: { id: "Email Tersalin!", en: "Email Copied!" },
    whatsappLabel: { id: "WhatsApp / Telepon", en: "WhatsApp / Phone" },
    locationLabel: { id: "Domisili", en: "Location" },
    footerNote: {
      id: "Dibangun dengan Next.js Static Export untuk GitHub Pages.",
      en: "Built with Next.js Static Export for GitHub Pages.",
    },
  },
  projectFilters: {
    all: { id: "Semua (8)", en: "All (8)" },
    enterprise: { id: "Enterprise & API", en: "Enterprise & API" },
    pos: { id: "POS & Ritel", en: "POS & Retail" },
    academic: { id: "Akademik & Islami", en: "Academic & Islamic" },
    ai: { id: "AI & Data", en: "AI & Data" },
  },
};
