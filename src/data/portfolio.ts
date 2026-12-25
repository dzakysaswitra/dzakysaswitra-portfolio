import type { Language } from "@/context/language-context";

export type LocalizedText = Record<Language, string>;

export type ProjectCategory = "all" | "dashboards" | "credit-ml" | "policy-health";

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectGalleryItem {
  src: string;
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  categories: Array<Exclude<ProjectCategory, "all">>;
  year: string;
  event: LocalizedText;
  badge?: LocalizedText;
  badgeTone?: "gold" | "emerald" | "slate";
  title: string;
  subtitle: LocalizedText;
  summary: LocalizedText;
  metrics: ProjectMetric[];
  methods: string[];
  coverImage: string;
  gallery: ProjectGalleryItem[];
  liveUrl?: string;
  liveLabel?: LocalizedText;
  embedUrl?: string;
  repoUrl?: string;
  repoLabel?: LocalizedText;
  repoStatus?: LocalizedText;
  caseStudy: {
    problem: LocalizedText;
    pipeline: Array<{
      step: string;
      title: LocalizedText;
      detail: LocalizedText;
    }>;
    impact: LocalizedText[];
    takeaway: LocalizedText;
  };
}

export interface HeroHighlight {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  metric: string;
  /** Headline number, written in each language's number style */
  value: LocalizedText;
  /** Plain words for what the headline number counts */
  valueLabel: LocalizedText;
  note: LocalizedText;
  href: string;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  division: LocalizedText;
  location: string;
  summary: LocalizedText;
  bullets: LocalizedText[];
  tags: string[];
}

export interface OrgRole {
  title: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  bullets: LocalizedText[];
}

export interface OrganizationTree {
  name: string;
  shortName: string;
  location: string;
  overallPeriod: LocalizedText;
  roles: OrgRole[];
}

export interface CommitteeItem {
  name: string;
  role: LocalizedText;
  period: LocalizedText;
  domain: LocalizedText;
  summary: LocalizedText;
}

export interface AwardEntry {
  title: LocalizedText;
  issuer: string;
  date: LocalizedText;
  highlight?: boolean;
  note?: LocalizedText;
}

export interface AwardYearGroup {
  year: string;
  items: AwardEntry[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: LocalizedText;
  credentialId?: string;
  image?: string;
  verifyUrl?: string;
  category: "certification" | "training";
}

export interface EducationItem {
  institution: string;
  degree: LocalizedText;
  period: LocalizedText;
  score: string;
  scoreMax: string;
  scoreLabel: LocalizedText;
  highlights: LocalizedText[];
}

export interface SkillGroup {
  title: LocalizedText;
  items: Array<{
    name: string;
    evidence: LocalizedText;
    evidenceProjectId?: string;
    evidenceHref?: string;
  }>;
}

export const SITE_META = {
  name: "Dzaky Saswitra",
  brandUpper: "DZAKY SASWITRA",
  shortWordmark: "DZAKY",
  email: "zakysaja794@gmail.com",
  location: "Semarang, Indonesia",
  linkedin: "https://www.linkedin.com/in/Dzaky-Saswitra",
  github: "https://github.com/dzakysaswitra",
  cvPath: "/cv/CV-Dzaky-Saswitra.pdf",
  cvFilename: "CV-Dzaky-Saswitra.pdf",
};

export const UI_COPY = {
  nav: {
    projects: { en: "Projects", id: "Proyek" },
    experience: { en: "Experience", id: "Pengalaman" },
    organizations: { en: "Organizations", id: "Organisasi" },
    awards: { en: "Awards", id: "Prestasi" },
    education: { en: "Education", id: "Pendidikan" },
    skills: { en: "Skills", id: "Keahlian" },
    contact: { en: "Contact", id: "Kontak" },
    downloadCv: { en: "Resume PDF", id: "Unduh CV" },
    menu: { en: "Menu", id: "Menu" },
  },
  hero: {
    eyebrow: {
      en: "UNIVERSITAS DIPONEGORO · STATISTICS · GPA 3.90 / 4.00",
      id: "UNIVERSITAS DIPONEGORO · S1 STATISTIKA · IPK 3,90 / 4,00",
    },
    tagline: {
      en: "Quantitative risk modeling, zero-leakage ML pipelines, and interactive decision dashboards for financial and public-policy impact.",
      id: "Pemodelan risiko kuantitatif, pipeline ML bebas leakage, dan dashboard keputusan interaktif untuk dampak finansial serta kebijakan publik.",
    },
    exploreCta: { en: "Explore Projects", id: "Lihat Proyek" },
    cvCta: { en: "Download CV", id: "Unduh CV (PDF)" },
    scrollLabel: { en: "Scroll to works", id: "Gulir ke karya" },
    switcherLabel: { en: "Highlights", id: "Sorotan utama" },
    jumpToEvidence: { en: "See proof", id: "Lihat bukti" },
  },
  sections: {
    projects: {
      kicker: { en: "SELECTED WORKS · 8 VERIFIED BUILDS", id: "KARYA PILIHAN · 8 PROYEK TERVERIFIKASI" },
      title: { en: "Models & live dashboards", id: "Model & dashboard interaktif" },
      lead: {
        en: "Every build pairs statistical rigor with measurable outputs—from national competition dashboards to zero-leakage credit risk engines.",
        id: "Setiap karya menggabungkan ketepatan statistik dengan hasil terukur—dari dashboard kompetisi nasional hingga mesin scoring risiko kredit bebas leakage.",
      },
      filters: {
        all: { en: "All Works", id: "Semua Karya" },
        dashboards: { en: "Live Dashboards", id: "Dashboard Interaktif" },
        "credit-ml": { en: "Credit & Risk ML", id: "Kredit & Risiko ML" },
        "policy-health": { en: "Public Policy & Health", id: "Kebijakan & Kesehatan" },
      },
      methodsLabel: { en: "Methods & Stack", id: "Metode & Stack" },
      readCaseStudy: { en: "Read Case Study", id: "Bedah Studi Kasus" },
      openLive: { en: "Live Dashboard", id: "Buka Dashboard" },
      viewCode: { en: "GitHub Repo", id: "Repositori" },
      modal: {
        problem: { en: "Problem & Context", id: "Permasalahan & Konteks" },
        pipeline: { en: "Methodology Pipeline", id: "Alur Metodologi" },
        impact: { en: "Verified Results & Impact", id: "Hasil & Dampak Terverifikasi" },
        visuals: { en: "Original Visuals & Architecture", id: "Visual Asli & Arsitektur" },
        visualsTab: { en: "Visuals", id: "Visual" },
        liveTab: { en: "Live App", id: "Aplikasi Live" },
        liveLoading: { en: "Loading interactive dashboard...", id: "Memuat dashboard interaktif..." },
        takeaway: { en: "Key Analytical Takeaway", id: "Intisari Analitis" },
        shareLink: { en: "Share link", id: "Salin tautan" },
        linkCopied: { en: "Link copied", id: "Tautan tersalin" },
        close: { en: "Close case study", id: "Tutup studi kasus" },
      },
    },
    quantLab: {
      kicker: { en: "INTERACTIVE · CREDIT RISK MODEL", id: "INTERAKTIF · MODEL RISIKO KREDIT" },
      title: { en: "Try my credit risk model", id: "Coba model risiko kredit saya" },
      lead: {
        en: "Built on my Merton (1974) study of the TLKM01CCN1 corporate bond. Move a slider and watch how likely the issuer is to default.",
        id: "Dibangun dari riset Merton (1974) saya pada obligasi korporasi TLKM01CCN1. Geser slider, lalu lihat seberapa besar peluang penerbit gagal bayar.",
      },
      steps: [
        { en: "Pick a scenario or move a slider", id: "Pilih skenario atau geser slider" },
        { en: "The curve shows where asset value can land", id: "Kurva menunjukkan ke mana nilai aset bisa bergerak" },
        { en: "Read the result in the four boxes below", id: "Baca hasilnya di empat kotak bawah" },
      ],
      presetsLabel: { en: "Scenario", id: "Skenario" },
      presets: {
        baseline: { en: "TLKM bond today", id: "Obligasi TLKM saat ini" },
        stress: { en: "Severe stress", id: "Stres berat" },
        crisis: { en: "High-debt crisis", id: "Krisis utang tinggi" },
      },
      reset: { en: "Reset", id: "Reset" },
      chartTitle: { en: "Where asset value can land", id: "Ke mana nilai aset bisa bergerak" },
      defaultZone: { en: "Default zone", id: "Zona gagal bayar" },
      barrierFar: {
        en: "Default line at −{dd}σ, far left of this chart",
        id: "Batas gagal bayar di −{dd}σ, jauh di kiri grafik",
      },
      controls: {
        leverage: {
          label: { en: "Debt vs. assets", id: "Utang dibanding aset" },
          symbol: "F / V₀",
          min: { en: "TLKM today", id: "TLKM saat ini" },
          max: { en: "distressed", id: "tertekan" },
        },
        volatility: {
          label: { en: "Asset value swings", id: "Gejolak nilai aset" },
          symbol: "σ",
          min: { en: "calm", id: "tenang" },
          max: { en: "crisis", id: "krisis" },
        },
        horizon: {
          label: { en: "Time to maturity", id: "Waktu jatuh tempo" },
          symbol: "τ",
          min: { en: "1 year", id: "1 tahun" },
          max: { en: "10 years", id: "10 tahun" },
        },
        confidence: {
          label: { en: "VaR confidence level", id: "Tingkat keyakinan VaR" },
        },
      },
      readouts: {
        dd: {
          label: { en: "Distance to default", id: "Jarak ke gagal bayar" },
          hint: { en: "above 3σ means very safe", id: "di atas 3σ berarti sangat aman" },
        },
        pd: {
          label: { en: "Chance of default", id: "Peluang gagal bayar" },
          hint: { en: "within {t} years", id: "dalam {t} tahun" },
        },
        var: {
          label: { en: "Worst 1-year loss (VaR)", id: "Rugi terburuk 1 tahun (VaR)" },
          hint: { en: "ES {es} · {conf} confidence", id: "ES {es} · keyakinan {conf}" },
        },
        rating: {
          label: { en: "Rating band", id: "Kelas peringkat" },
          hint: { en: "indicative, PEFINDO-style", id: "indikatif, gaya PEFINDO" },
        },
      },
      formulaLabel: { en: "Formula", id: "Rumus" },
      formulaNote: {
        en: "Merton d₂ = [ln(V₀/F) + (r − ½σ²)τ] / (σ√τ) · PD = Φ(−d₂) · Baseline TLKM01CCN1 (IDR 1.2T, V₀ IDR 287.99T, σ_A 5.06%) yields DD ≈ 53σ (PEFINDO idAAA).",
        id: "Merton d₂ = [ln(V₀/F) + (r − ½σ²)τ] / (σ√τ) · PD = Φ(−d₂) · Baseline TLKM01CCN1 (Rp 1,2T, V₀ Rp 287,99T, σ_A 5,06%) menghasilkan DD ≈ 53σ (PEFINDO idAAA).",
      },
    },
    experience: {
      kicker: { en: "PROFESSIONAL TRACK", id: "PENGALAMAN PROFESIONAL" },
      title: { en: "Government treasury & data operations", id: "Operasional data & perbendaharaan" },
      lead: {
        en: "Hands-on institutional experience consolidating multi-year state revenue datasets and enforcing billing audit compliance.",
        id: "Pengalaman langsung di instansi pemerintah dalam konsolidasi data penerimaan negara multi-tahun dan validasi kepatuhan tagihan.",
      },
    },
    organizations: {
      kicker: { en: "LEADERSHIP & COMMUNITY", id: "KEPEMIMPINAN & KEPANITIAAN" },
      title: { en: "Organizations & campus committees", id: "Organisasi & kontribusi kampus" },
      lead: {
        en: "Leading student sports operations at BIOSS UNDIP alongside high-execution logistics and field coordination across national campus events.",
        id: "Memimpin operasional divisi di BIOSS Statistika UNDIP serta mengeksekusi logistik dan koordinasi lapangan di berbagai agenda nasional kampus.",
      },
      currentBadge: { en: "current", id: "aktif" },
      committeesTitle: { en: "Committees & Social Initiatives", id: "Kepanitiaan & Pengabdian Masyarakat" },
    },
    awards: {
      kicker: { en: "RECOGNITION & CREDENTIALS", id: "PRESTASI & SERTIFIKASI" },
      title: { en: "Competitions, awards & certifications", id: "Kompetisi, prestasi & sertifikasi" },
      lead: {
        en: "National data analytics podium finish, competitive modeling benchmarks, and verified industry credentials.",
        id: "Podium kompetisi analisis data tingkat nasional, rekam jejak lomba pemodelan, serta sertifikasi industri terverifikasi.",
      },
      credentialsTitle: { en: "Verified Certifications & Trainings", id: "Sertifikasi & Pelatihan Terverifikasi" },
      viewCert: { en: "View certificate", id: "Lihat sertifikat" },
      verifyCert: { en: "Verify official credential", id: "Verifikasi kredensial resmi" },
      trainingTag: { en: "Training", id: "Pelatihan" },
      trainingNote: { en: "Department training", id: "Pelatihan jurusan" },
    },
    education: {
      kicker: { en: "ACADEMIC FOUNDATION", id: "LANDASAN AKADEMIK" },
      title: { en: "Education", id: "Pendidikan" },
      lead: {
        en: "Strong quantitative foundation in mathematical statistics, time series, multivariate analysis, and financial modeling.",
        id: "Fondasi kuantitatif yang kuat pada statistika matematika, deret waktu, analisis multivariat, dan pemodelan keuangan.",
      },
    },
    skills: {
      kicker: { en: "EVIDENCE-LINKED MATRIX", id: "MATRIKS BERBASIS BUKTI" },
      title: { en: "Skills backed by shipped work", id: "Keahlian teruji di proyek nyata" },
      lead: {
        en: "No subjective progress bars—every method and tool below links straight to the project or internship where it was deployed.",
        id: "Tanpa progress bar subjektif—setiap metode dan perangkat di bawah ini terhubung langsung ke proyek atau magang tempat keahlian itu diterapkan.",
      },
    },
    contact: {
      kicker: { en: "GET IN TOUCH", id: "HUBUNGI SAYA" },
      title: { en: "Let's turn complex data into clear decisions.", id: "Mari ubah data kompleks menjadi keputusan yang jernih." },
      copy: { en: "Copy email", id: "Salin email" },
      copied: { en: "Copied", id: "Tersalin" },
      backToTop: { en: "Back to top", id: "Kembali ke atas" },
      replayIntro: { en: "Replay intro", id: "Putar ulang intro" },
      footerNote: {
        en: "Semarang, Indonesia · Statistics Undergraduate @ Universitas Diponegoro",
        id: "Semarang, Indonesia · Mahasiswa S1 Statistika Universitas Diponegoro",
      },
    },
  },
} as const;

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    id: "gelar-rasa",
    tag: { en: "3RD PLACE · NATIONAL", id: "JUARA 3 · NASIONAL" },
    title: {
      en: "Gelar Rasa 2026 Dashboard Competition",
      id: "Kompetisi Dashboard Gelar Rasa 2026",
    },
    metric: "667,981 hrs",
    value: { en: "667,981", id: "667.981" },
    valueLabel: {
      en: "hourly air-quality records processed",
      id: "rekaman kualitas udara per jam diolah",
    },
    note: {
      en: "Built Roots to Clarity with Team BigDonss—mapping 27 AQMS stations to 79.3% of preventable respiratory hospitalizations.",
      id: "Merancang Roots to Clarity bersama Team BigDonss—memetakan 27 stasiun AQMS yang terkait 79,3% rawat inap pernapasan.",
    },
    href: "#project-roots-to-clarity",
  },
  {
    id: "bea-cukai",
    tag: { en: "GOVERNMENT INTERNSHIP", id: "MAGANG INSTANSI" },
    title: {
      en: "KPPBC TMP Tanjung Emas — Treasury",
      id: "KPPBC TMP Tanjung Emas — Perbendaharaan",
    },
    metric: "5-Year Audit",
    value: { en: "5", id: "5" },
    valueLabel: {
      en: "years of treasury archives processed",
      id: "tahun arsip perbendaharaan diolah",
    },
    note: {
      en: "Consolidated multi-file treasury transactions into a master dataset and validated STPNP state-revenue billing records.",
      id: "Mengonsolidasi file transaksi perbendaharaan menjadi master dataset serta memvalidasi dokumen STPNP & kode billing negara.",
    },
    href: "#experience",
  },
  {
    id: "logika-ui",
    tag: { en: "DSC LOGIKA UI 2026", id: "DSC LOGIKA UI 2026" },
    title: {
      en: "Quad-Engine Credit Default Risk Scoring",
      id: "Pipeline Scoring Risiko Gagal Bayar Kredit",
    },
    metric: "KS ≥ 0.5270",
    value: { en: "0.5270", id: "0,5270" },
    valueLabel: {
      en: "KS score · credit default model",
      id: "skor KS · model gagal bayar kredit",
    },
    note: {
      en: "Engineered 1,026 zero-leakage features and Direct Simplex KS Optimization across 30,000 credit applications.",
      id: "Merekayasa 1.026 fitur bebas leakage dan Direct Simplex KS Optimization pada 30.000 aplikasi kredit.",
    },
    href: "#project-logika-credit-scoring",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "roots-to-clarity",
    categories: ["dashboards", "policy-health"],
    year: "2026",
    event: {
      en: "Gelar Rasa 2026 · UPN \"Veteran\" Jawa Timur · Team BigDonss",
      id: "Gelar Rasa 2026 · UPN \"Veteran\" Jawa Timur · Team BigDonss",
    },
    badge: { en: "3rd Place Winner", id: "Juara 3 Nasional" },
    badgeTone: "gold",
    title: "Roots to Clarity",
    subtitle: {
      en: "National Air Quality & Respiratory Health Intelligence Dashboard",
      id: "Dashboard Intelijen Kualitas Udara Nasional & Risiko Kesehatan Pernapasan",
    },
    summary: {
      en: "Interactive React & Apache ECharts command center processing 667,981 hourly AQMS telemetry records across 27 stations and 26 referral hospitals. Models pollution-exposure lag effects and ranks sensor intervention priorities.",
      id: "Command center interaktif berbasis React & Apache ECharts yang mengolah 667.981 rekaman telemetri AQMS jam-an pada 27 stasiun dan 26 rumah sakit rujukan untuk memodelkan efek jeda polusi dan prioritas sensor.",
    },
    metrics: [
      { value: "667,981", label: { en: "Hourly AQMS Records", id: "Data Telemetri Jam-an" } },
      { value: "79.3%", label: { en: "Cases at 6 Epicenters", id: "Kasus di 6 Episentrum" } },
      { value: "17,233", label: { en: "Respiratory Admissions", id: "Rawat Inap Pernapasan" } },
    ],
    methods: ["React & TypeScript", "Apache ECharts", "ISPU / IKU Modeling", "Exposure Lag Analysis", "4D Priority Index"],
    coverImage: "/projects/roots-overview.png",
    gallery: [
      {
        src: "/projects/roots-overview.png",
        caption: {
          en: "Live interactive dashboard overview: station telemetry, health lag curves, and epicenter priority scoring.",
          id: "Tampilan dashboard interaktif: telemetri stasiun, kurva jeda dampak kesehatan, dan skor prioritas episentrum.",
        },
      },
      {
        src: "/projects/roots-architecture.svg",
        caption: {
          en: "End-to-end telemetry ingestion, cleaning (594,083 valid hours), and analytical module architecture.",
          id: "Arsitektur pemrosesan telemetri (594.083 jam bersih) dan modul analitik interaktif.",
        },
      },
    ],
    liveUrl: "https://roots-to-clarity.vercel.app/",
    liveLabel: { en: "Open Live Dashboard", id: "Buka Dashboard Live" },
    embedUrl: "https://roots-to-clarity.vercel.app/",
    repoUrl: "https://github.com/dzakysaswitra/roots-to-clarity-gelar-rasa-2026",
    caseStudy: {
      problem: {
        en: "Indonesia's 27 AQMS stations produce noisy, high-frequency air pollution streams disconnected from hospital respiratory admission logs, leaving regulators without clear geographic intervention priorities.",
        id: "27 stasiun AQMS Indonesia menghasilkan data polusi berfrekuensi tinggi yang terpisah dari data rawat inap pernapasan rumah sakit, sehingga pembuat kebijakan kesulitan memprioritaskan intervensi wilayah.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "Telemetry Audit & Cleaning", id: "Audit & Pembersihan Telemetri" },
          detail: {
            en: "Audited 667,981 raw hourly rows across 27 stations, isolating 594,083 verified clean hours after sensor anomaly and missing-gap handling.",
            id: "Mengaudit 667.981 baris data jam-an pada 27 stasiun hingga diperoleh 594.083 jam bersih bebas anomali sensor.",
          },
        },
        {
          step: "02",
          title: { en: "Health Lag Alignment", id: "Penyelarasan Jeda Dampak Kesehatan" },
          detail: {
            en: "Aligned daily respiratory admissions from 26 referral hospitals against PM2.5/PM10 exposure spikes to quantify delayed morbidity impact.",
            id: "Menyelaraskan data harian rawat inap pernapasan dari 26 rumah sakit rujukan terhadap lonjakan PM2.5/PM10.",
          },
        },
        {
          step: "03",
          title: { en: "4D Sensor Priority Calculator", id: "Kalkulator Prioritas Sensor 4D" },
          detail: {
            en: "Engineered a multi-criteria priority engine plus ISPU/IKU converter and head-to-head station comparator in React & ECharts.",
            id: "Membangun mesin prioritas multikriteria lengkap dengan konverter ISPU/IKU dan pembanding stasiun di React & ECharts.",
          },
        },
        {
          step: "04",
          title: { en: "Decision Deployment", id: "Deployment Keputusan" },
          detail: {
            en: "Shipped to Vercel for live national finals presentation, earning 3rd Place at Gelar Rasa 2026.",
            id: "Di-deploy ke Vercel untuk presentasi final nasional dan meraih Juara 3 pada Gelar Rasa 2026.",
          },
        },
      ],
      impact: [
        {
          en: "Pinpointed 6 high-burden epicenter stations linked to 79.3% (17,233 cases) of preventable respiratory hospitalizations.",
          id: "Mengidentifikasi 6 stasiun episentrum yang berkaitan dengan 79,3% (17.233 kasus) rawat inap pernapasan yang dapat dicegah.",
        },
        {
          en: "Awarded 3rd Place nationally at Dashboard Analysis Competition Gelar Rasa 2026 (UPN \"Veteran\" Jawa Timur).",
          id: "Meraih Juara 3 nasional pada Dashboard Analysis Competition Gelar Rasa 2026 (UPN \"Veteran\" Jawa Timur).",
        },
      ],
      takeaway: {
        en: "Concentrating air-quality remediation on the top 6 epicenter zones captures nearly four-fifths of severe respiratory health burden.",
        id: "Memfokuskan intervensi kualitas udara pada 6 zona episentrum utama menjawab hampir empat per lima beban rawat inap pernapasan.",
      },
    },
  },
  {
    id: "napasnusa",
    categories: ["dashboards", "policy-health"],
    year: "2026",
    event: {
      en: "AI & Coding Dashboard Challenge 2026 · FST UIN Raden Intan Lampung",
      id: "AI & Coding Dashboard Challenge 2026 · FST UIN Raden Intan Lampung",
    },
    badge: { en: "Live Web App", id: "Aplikasi Web Live" },
    badgeTone: "emerald",
    title: "NapasNusa",
    subtitle: {
      en: "38-Province Air Exposure Radar & Clean-Air Transition Simulator",
      id: "Radar Paparan Polusi Udara 38 Provinsi & Simulator Transisi Udara Bersih",
    },
    summary: {
      en: "Interactive React, ECharts & GSAP environmental command center combining 54,340 daily CAMS/ERA5 records across all 38 Indonesian provincial capitals (2023–2026) with BPS demographics and KLH IKU archives. Features landmark PM2.5 haze rendering, a WHO Clean-Sky comparator, 4-cluster PCA typology, HC3/Ridge driver modeling, and a 7-step interactive story mode.",
      id: "Command center lingkungan interaktif berbasis React, ECharts & GSAP yang menggabungkan 54.340 observasi harian CAMS/ERA5 pada 38 ibu kota provinsi Indonesia (2023–2026) dengan data BPS dan arsip IKU KLH/BPLH. Dilengkapi efek kabut PM2.5 pada 38 ikon kota, pembanding langit bersih WHO, tipologi 4 klaster PCA, regresi HC3/Ridge, serta mode cerita 7 langkah.",
    },
    metrics: [
      { value: "54,340", label: { en: "Daily Records (38 Prov)", id: "Observasi Harian (38 Prov)" } },
      { value: "70.4%", label: { en: "Pop > PP 22 (198.1M)", id: "Penduduk > PP 22 (198,1 Jt)" } },
      { value: "78.2%", label: { en: "PM2.5 OLS HC3 R²", id: "R² OLS HC3 PM2.5" } },
    ],
    methods: [
      "React & TypeScript",
      "Apache ECharts & GSAP",
      "K-Means & 2D PCA (88.0%)",
      "OLS HC3 & Ridge LOOCV",
      "CAMS / BPS / KLH Pipeline",
    ],
    coverImage: "/projects/napasnusa-overview.png",
    gallery: [
      {
        src: "/projects/napasnusa-overview.png",
        caption: {
          en: "38-province exposure map with population-weighted PM2.5 KPIs (27.33 µg/m³), dynamic 2023–2026 timeline, and live Monas PM2.5 haze comparator.",
          id: "Peta paparan 38 provinsi dengan KPI PM2.5 tertimbang penduduk (27,33 µg/m³), lini masa 2023–2026, dan panel kabut Monas interaktif.",
        },
      },
      {
        src: "/projects/napasnusa-analytics.png",
        caption: {
          en: "4-cluster provincial typology via 2D PCA (88.0% variance) alongside HC3-robust OLS & Ridge regression driver diagnostics (R² = 78.2%, max VIF = 4.28).",
          id: "Tipologi 4 klaster provinsi berbasis PCA 2D (88,0% varians) bersama diagnostik faktor pemicu regresi OLS HC3 & Ridge (R² = 78,2%, VIF maks. 4,28).",
        },
      },
    ],
    liveUrl: "https://napasnusa.vercel.app",
    liveLabel: { en: "Open Live Dashboard", id: "Buka Dashboard Live" },
    embedUrl: "https://napasnusa.vercel.app",
    repoStatus: { en: "Private competition repo", id: "Repo kompetisi privat" },
    caseStudy: {
      problem: {
        en: "Simple national PM2.5 averages (14.75 µg/m³) severely understate real human exposure in Indonesia: population-weighted PM2.5 reaches 27.33 µg/m³ (1.82× PP 22/2021), leaving 198.13 million residents across 10 provinces breathing air above national annual limits.",
        id: "Rata-rata PM2.5 nasional sederhana (14,75 µg/m³) menyamarkan paparan nyata penduduk Indonesia: PM2.5 tertimbang penduduk mencapai 27,33 µg/m³ (1,82× batas PP 22/2021), membuat 198,13 juta jiwa di 10 provinsi terpapar di atas ambang tahunan nasional.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "Multi-Source Official Ingestion", id: "Integrasi Data Resmi Multi-Sumber" },
          detail: {
            en: "Built a 6-script Python pipeline fusing 54,340 zero-missing daily CAMS/ERA5 observations (Jan 2023 – Nov 2026, 47 complete months) with BPS 2024/2025 population & 172.9M vehicle statistics and KLH/BPLH 2025 IKU archives.",
            id: "Membangun 6 skrip pipeline Python yang memadukan 54.340 observasi harian CAMS/ERA5 tanpa nilai kosong (Jan 2023 – Nov 2026, 47 bulan penuh) dengan data BPS (281,6 juta jiwa & 172,9 juta kendaraan) serta arsip IKU KLH/BPLH 2025.",
          },
        },
        {
          step: "02",
          title: { en: "K-Means Typology & Robust Drivers", id: "Tipologi K-Means & Model Faktor Pemicu" },
          detail: {
            en: "Segmented all 38 provinces into 4 policy archetypes (ARI = 1.000, 2D PCA = 88.0% variance) and estimated HC3-robust OLS models (PM2.5 R² = 78.2%, Ridge LOOCV = 70.39%, max VIF = 4.28; NO₂ R² = 66.7%).",
            id: "Mengelompokkan 38 provinsi menjadi 4 tipologi kebijakan (ARI = 1,000; PCA 2D = 88,0% varians) dan mengestimasi model OLS HC3 (PM2.5 R² = 78,2%, Ridge LOOCV = 70,39%, VIF maks. 4,28; NO₂ R² = 66,7%).",
          },
        },
        {
          step: "03",
          title: { en: "Cross-Source Audit & Haze Detection", id: "Validasi Lintas Sumber & Deteksi Karhutla" },
          detail: {
            en: "Cross-checked satellite CAMS SO₂/NO₂ against KLH IKU (r = -0.908 / -0.722) and quantified the Aug–Oct 2026 Central Kalimantan haze episode (16.77× baseline, 1,228.4 µg/m³ peak day, 59 Hazardous ISPU days).",
            id: "Memvalidasi CAMS SO₂/NO₂ terhadap IKU KLH (r = -0,908 / -0,722) serta mengkuantifikasi episode kabut asap Kalimantan Tengah Agu–Okt 2026 (16,77× baseline, puncak 1.228,4 µg/m³, 59 hari ISPU Berbahaya).",
          },
        },
        {
          step: "04",
          title: { en: "Interactive Glass UI & Test Suite", id: "Antarmuka Interaktif & Uji Otomatis" },
          detail: {
            en: "Shipped a React 18 + ECharts + GSAP web app with 38 landmark backdrops, WHO Clean-Sky slider, animated RankRace, 1,430-day ISPU calendar, 7-step Story Mode, and 38 passing Vitest unit tests.",
            id: "Merilis aplikasi web React 18 + ECharts + GSAP dengan 38 foto ikon kota, slider Langit Bersih WHO, RankRace animasi, kalender ISPU 1.430 hari, Mode Cerita 7 langkah, dan 38 unit test Vitest.",
          },
        },
      ],
      impact: [
        {
          en: "Revealed that Clusters A + B (just 7 densely populated provinces) concentrate 172.5M people (61.3% of Indonesia) in high-exposure corridors.",
          id: "Mengungkap bahwa Klaster A + B (hanya 7 provinsi padat penduduk) memusatkan 172,5 juta jiwa (61,3% penduduk Indonesia) pada koridor paparan tinggi.",
        },
        {
          en: "Equipped policy users with a province-level reduction simulator showing exact cut targets (e.g., -20.4% minimum reduction for Bandar Lampung to meet PP 22/2021).",
          id: "Menyediakan simulator transisi per provinsi dengan target penurunan terukur (mis. minimal -20,4% untuk Bandar Lampung agar memenuhi PP 22/2021).",
        },
      ],
      takeaway: {
        en: "Weighting air pollution by population shifts policy urgency from sparse simple averages to the dense megapolitan corridors where over 70% of citizens live above national standards.",
        id: "Pembobotan polusi udara menurut jumlah penduduk mengubah prioritas kebijakan dari rata-rata datar menuju koridor megapolitan tempat lebih dari 70% warga hidup di atas ambang nasional.",
      },
    },
  },
  {
    id: "sintesis-jatim",
    categories: ["dashboards", "policy-health"],
    year: "2026",
    event: {
      en: "Airlangga Statistics Essay Competition (ASEC) · Universitas Airlangga",
      id: "Airlangga Statistics Essay Competition (ASEC) · Universitas Airlangga",
    },
    badge: { en: "Live Web GIS", id: "Web GIS Live" },
    badgeTone: "emerald",
    title: "SINTESIS JATIM",
    subtitle: {
      en: "East Java Stunting Panel FPCM Clustering & Interactive Web GIS",
      id: "Klasterisasi Panel FPCM Stunting Jawa Timur & Web GIS Simulasi Kebijakan",
    },
    summary: {
      en: "Dynamic Fuzzy Possibilistic C-Means (FPCM) panel clustering across all 38 East Java regencies/cities (2021–2024) using 5 IKPS indicators, deployed as a 5-module Leaflet Web GIS policy simulator.",
      id: "Klasterisasi panel dinamis Fuzzy Possibilistic C-Means (FPCM) pada 38 kab/kota Jawa Timur (2021–2024) berbasis 5 indikator IKPS, dipublikasikan sebagai simulator kebijakan Web GIS 5 modul.",
    },
    metrics: [
      { value: "38", label: { en: "Regencies / Cities", id: "Kabupaten / Kota" } },
      { value: "-19.80 pp", label: { en: "Upgrading Cluster Drop", id: "Penurunan Klaster Naik" } },
      { value: "F = 5.03", label: { en: "External ANOVA Proof", id: "Validasi ANOVA Eksternal" } },
    ],
    methods: ["FPCM Panel Clustering", "R & Python", "Leaflet Web GIS", "Multivariate Diagnostics", "Policy Simulator"],
    coverImage: "/projects/sintesis-overview.png",
    gallery: [
      {
        src: "/projects/sintesis-overview.png",
        caption: {
          en: "SINTESIS JATIM Web GIS interface featuring choropleth migration layers, 5D radar comparison, and policy sliders.",
          id: "Antarmuka Web GIS SINTESIS JATIM dengan peta tematik migrasi klaster, radar 5D, dan slider kebijakan.",
        },
      },
      {
        src: "/projects/sintesis-architecture.svg",
        caption: {
          en: "4-stage panel diagnostics, FPCM validation (VIF < 2.03), migration matrix, and Web GIS pipeline.",
          id: "Pipeline 4 tahap: diagnostik panel, validasi FPCM (VIF < 2,03), matriks migrasi, dan Web GIS.",
        },
      },
    ],
    liveUrl: "https://sintesis-jatim.netlify.app/",
    liveLabel: { en: "Open Web GIS", id: "Buka Web GIS" },
    embedUrl: "https://sintesis-jatim.netlify.app/",
    repoUrl: "https://github.com/dzakysaswitra/sintesis-jatim-stunting-fpcm",
    caseStudy: {
      problem: {
        en: "Static cross-sectional stunting maps hide whether districts are improving or stagnating over time and fail to handle overlapping socio-health vulnerabilities.",
        id: "Peta stunting statis menyembunyikan dinamika daerah yang membaik atau stagnan antar-tahun serta kurang menangkap tumpang tindih kerentanan sosial-kesehatan.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "Panel Diagnostics", id: "Diagnostik Data Panel" },
          detail: {
            en: "Audited 38 East Java regions (2021–2024) across 5 IKPS indicators using Mahalanobis outlier checks, KMO/Bartlett tests, and multicollinearity screening (VIF < 2.03).",
            id: "Mengaudit 38 wilayah Jawa Timur (2021–2024) pada 5 indikator IKPS via uji outlier Mahalanobis, KMO/Bartlett, dan VIF < 2,03.",
          },
        },
        {
          step: "02",
          title: { en: "Dynamic FPCM Clustering", id: "Klasterisasi FPCM Dinamis" },
          detail: {
            en: "Estimated Fuzzy + Possibilistic membership degrees (c = 2), validated internally (PC, PE, MPC) and externally via ANOVA (F = 5.03).",
            id: "Mengestimasi derajat keanggotaan Fuzzy + Possibilistic (c = 2) dengan validasi internal (PC, PE, MPC) dan ANOVA eksternal (F = 5,03).",
          },
        },
        {
          step: "03",
          title: { en: "4-Trajectory Migration Matrix", id: "Matriks Migrasi 4 Trajektori" },
          detail: {
            en: "Tracked transitions into Upgrading (2 districts), Consistently Superior (17), Downgrading (4), and Consistently Vulnerable (15, centered in Madura & Tapal Kuda).",
            id: "Memetakan pergerakan wilayah ke Naik Kelas (2), Konsisten Unggul (17), Turun Kelas (4), dan Konsisten Rentan (15, dominan Madura & Tapal Kuda).",
          },
        },
        {
          step: "04",
          title: { en: "5-Module Leaflet Web GIS", id: "Web GIS Leaflet 5 Modul" },
          detail: {
            en: "Deployed interactive executive overview, choropleth map, 5D radar comparator, sectoral breakdown, and live policy simulator to Netlify.",
            id: "Mendeploy ringkasan eksekutif, peta Leaflet, komparasi radar 5D, analisis sektoral, dan simulator kebijakan ke Netlify.",
          },
        },
      ],
      impact: [
        {
          en: "Quantified how Upgrading districts (Bondowoso & Tuban) achieved a -19.80 percentage-point reduction in stunting prevalence.",
          id: "Mengkuantifikasi keberhasilan kabupaten Naik Kelas (Bondowoso & Tuban) yang menurunkan prevalensi stunting sebesar -19,80 poin persentase.",
        },
        {
          en: "Turned an econometric essay into an immediately testable public-policy Web GIS platform.",
          id: "Mengubah esai statistik menjadi platform Web GIS yang langsung dapat disimulasikan oleh pemangku kebijakan.",
        },
      ],
      takeaway: {
        en: "Combining fuzzy typicality with panel migration reveals structural vulnerability pockets in Madura and Tapal Kuda that single-year averages obscure.",
        id: "Penggabungan keanggotaan fuzzy dan matriks migrasi panel menyingkap kantong kerentanan struktural di Madura & Tapal Kuda yang tak tampak pada rata-rata satu tahun.",
      },
    },
  },
  {
    id: "logika-credit-scoring",
    categories: ["credit-ml"],
    year: "2026",
    event: {
      en: "DSC LOGIKA UI 2026 · Universitas Indonesia · Team Bigdons",
      id: "DSC LOGIKA UI 2026 · Universitas Indonesia · Team Bigdons",
    },
    badge: { en: "Quant Credit Risk", id: "Risiko Kredit Kuantitatif" },
    badgeTone: "emerald",
    title: "Quad-Engine Credit Default Scoring",
    subtitle: {
      en: "Zero-Leakage Behavioral Feature Engineering & Direct Simplex KS Optimization",
      id: "Rekayasa Fitur Perilaku Bebas Leakage & Optimasi KS Direct Simplex",
    },
    summary: {
      en: "Production-grade credit default scoring pipeline with 1,026 engineered behavioral, repayment-streak, rejection-history, and velocity features across 30,000 test applications—achieving OOF KS ≥ 0.5270 with zero-tie calibration.",
      id: "Pipeline scoring gagal bayar kredit dengan 1.026 fitur perilaku, tren pelunasan, riwayat penolakan, dan kecepatan transaksi pada 30.000 aplikasi uji—mencapai OOF KS ≥ 0,5270 dengan kalibrasi tanpa tie.",
    },
    metrics: [
      { value: "≥ 0.5270", label: { en: "Out-of-Fold KS Score", id: "Skor Out-of-Fold KS" } },
      { value: "1,026", label: { en: "Leak-Free Features", id: "Fitur Bebas Leakage" } },
      { value: "30,000", label: { en: "Test Applications", id: "Aplikasi Uji Kredit" } },
    ],
    methods: ["LightGBM", "XGBoost Hist", "Quantile LogReg", "Direct Simplex KS", "Multi-Seed Bagging"],
    coverImage: "/projects/logika-importance.png",
    gallery: [
      {
        src: "/projects/logika-importance.png",
        caption: {
          en: "Top 15 behavioral and repayment-streak risk drivers discovered across the 1,026-feature universe.",
          id: "15 faktor pendorong risiko perilaku dan tren pembayaran teratas dari 1.026 fitur.",
        },
      },
      {
        src: "/projects/logika-architecture.svg",
        caption: {
          en: "Zero-fold-leakage Quad-Engine Multi-Seed Bagging ensemble and Direct Simplex KS optimization flow.",
          id: "Arsitektur Quad-Engine Multi-Seed Bagging bebas kebocoran fold dan optimasi KS Direct Simplex.",
        },
      },
    ],
    repoUrl: "https://github.com/dzakysaswitra/logika-ui-2026-credit-scoring",
    caseStudy: {
      problem: {
        en: "Retail credit default prediction under a 13.58% default prior requires maximizing Kolmogorov-Smirnov (KS) separation without target leakage or probability ties across heterogeneous applicant tables.",
        id: "Prediksi gagal bayar kredit ritel dengan prior default 13,58% menuntut pemaksimalan pemisahan Kolmogorov-Smirnov (KS) tanpa kebocoran target maupun tie probabilitas.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "1,026 Behavioral Features", id: "1.026 Fitur Perilaku" },
          detail: {
            en: "Constructed strictly out-of-fold repayment streaks, past-rejection ratios, bureau utilization ratios, and e-commerce velocity aggregates.",
            id: "Membangun fitur streak pelunasan, rasio penolakan historis, utilisasi biro kredit, dan kecepatan transaksi e-commerce secara ketat bebas leakage.",
          },
        },
        {
          step: "02",
          title: { en: "Quad-Engine Multi-Seed Bagging", id: "Ensemble Quad-Engine Multi-Seed" },
          detail: {
            en: "Trained four distinct model families: LightGBM Shallow, LightGBM Deep, XGBoost Hist, and Quantile-Transformed Logistic Regression.",
            id: "Melatih 4 arsitektur berbeda: LightGBM Shallow, LightGBM Deep, XGBoost Hist, dan Quantile Logistic Regression.",
          },
        },
        {
          step: "03",
          title: { en: "Direct Simplex KS Optimization", id: "Optimasi KS Direct Simplex" },
          detail: {
            en: "Replaced generic log-loss blending with direct Nelder-Mead / Simplex optimization targeting the exact KS separation metric on OOF predictions.",
            id: "Mengganti bobot blending standar dengan optimasi Simplex langsung terhadap metrik pemisahan KS pada prediksi OOF.",
          },
        },
        {
          step: "04",
          title: { en: "Zero-Tie Probability Calibration", id: "Kalibrasi Probabilitas Tanpa Tie" },
          detail: {
            en: "Verified rank stability across folds (Mean Fold KS 0.5285+) with monotonic zero-tie scoring output.",
            id: "Memverifikasi kestabilan peringkat antar-fold (Mean Fold KS 0,5285+) dengan output probabilitas mulus tanpa tie.",
          },
        },
      ],
      impact: [
        {
          en: "Achieved OOF KS ≥ 0.5270 (Mean Fold KS 0.5285+) across 30,000 test applications.",
          id: "Mencapai OOF KS ≥ 0,5270 (Mean Fold KS 0,5285+) pada 30.000 aplikasi kredit uji.",
        },
        {
          en: "Demonstrated strong diversity gain by blending linear quantile-transformed models with shallow and deep gradient-boosted trees.",
          id: "Membuktikan peningkatan diversitas ensemble yang signifikan saat menggabungkan model linier kuantil dengan gradient-boosted trees.",
        },
      ],
      takeaway: {
        en: "Metric-aligned ensembling (optimizing KS directly) and leak-free behavioral streak features outperform naive deeper trees.",
        id: "Ensembling yang selaras langsung dengan metrik KS dan fitur perilaku bebas leakage mengungguli penambahan kompleksitas pohon secara naif.",
      },
    },
  },
  {
    id: "kompas-terdidik",
    categories: ["dashboards", "policy-health"],
    year: "2026",
    event: {
      en: "DAC Data Slayer 4.0 · Telkom University Purwokerto · Team BigDonss",
      id: "DAC Data Slayer 4.0 · Telkom University Purwokerto · Team BigDonss",
    },
    badge: { en: "Power BI + Panel", id: "Power BI + Panel" },
    badgeTone: "slate",
    title: "KOMPAS TERDIDIK",
    subtitle: {
      en: "Central Java Educated Unemployment & Vocational Mismatch Simulator",
      id: "Dashboard Pengangguran Terdidik & Ketidaksesuaian Vokasi Jawa Tengah",
    },
    summary: {
      en: "Two-page Power BI executive dashboard backed by a balanced BPS panel econometrics pipeline (Random Effects with Clustered SE), Robust MCD outlier audit, K-Medoids (k = 4), and a 3-lever DAX What-If policy simulator across 35 Central Java regions.",
      id: "Dashboard Power BI 2 halaman yang ditopang ekonometrika panel seimbang BPS (Random Effects dengan Clustered SE), audit outlier Robust MCD, K-Medoids (k = 4), dan simulator kebijakan DAX 3 tuas pada 35 kab/kota Jawa Tengah.",
    },
    metrics: [
      { value: "35", label: { en: "Central Java Districts", id: "Kab/Kota Jawa Tengah" } },
      { value: "175", label: { en: "Panel Obs (2020–2024)", id: "Observasi Panel (5 Thn)" } },
      { value: "3-Lever", label: { en: "DAX What-If Simulator", id: "Simulator Kebijakan DAX" } },
    ],
    methods: ["Power BI & DAX", "Panel Econometrics (REM)", "K-Medoids (k=4)", "Robust MCD Audit", "95% CI Simulator"],
    coverImage: "/projects/kompas-page1.png",
    gallery: [
      {
        src: "/projects/kompas-page1.png",
        caption: {
          en: "Page 1 — Diagnostic landscape of educated unemployment, vocational mismatch, and K-Medoids regional typologies.",
          id: "Halaman 1 — Lanskap diagnostik pengangguran terdidik, mismatch vokasi, dan tipologi wilayah K-Medoids.",
        },
      },
      {
        src: "/projects/kompas-page2.png",
        caption: {
          en: "Page 2 — Interactive 3-lever DAX What-If policy simulator with 95% econometric confidence intervals.",
          id: "Halaman 2 — Simulator kebijakan DAX What-If 3 tuas lengkap dengan selang kepercayaan ekonometrika 95%.",
        },
      },
    ],
    repoUrl: "https://github.com/satriaazmi/dac-dataslayer4-jateng",
    repoLabel: { en: "Team Repository", id: "Repositori Tim" },
    caseStudy: {
      problem: {
        en: "Educated unemployment in Central Java varies sharply across industrial vs. agrarian regencies, making uniform provincial job-training policies inefficient.",
        id: "Pengangguran terdidik di Jawa Tengah sangat timpang antara wilayah industri dan agraris sehingga kebijakan pelatihan kerja seragam menjadi tidak efisien.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "BPS Panel & MCD Audit", id: "Panel BPS & Audit MCD" },
          detail: {
            en: "Built a 5-year balanced panel (35 districts × 5 years = 175 obs) and screened multivariate leverage points via Robust Minimum Covariance Determinant (MCD).",
            id: "Menyusun panel seimbang 5 tahun (35 kab/kota × 5 tahun = 175 obs) dan mengaudit pencilan multivariat melalui Robust MCD.",
          },
        },
        {
          step: "02",
          title: { en: "K-Medoids Regional Typology", id: "Tipologi Wilayah K-Medoids" },
          detail: {
            en: "Segmented districts into 4 resilient labor-market profiles resistant to outlier distortion.",
            id: "Mengelompokkan daerah menjadi 4 profil pasar tenaga kerja yang kebal terhadap distorsi pencilan.",
          },
        },
        {
          step: "03",
          title: { en: "Random Effects Panel Model", id: "Model Panel Random Effects" },
          detail: {
            en: "Estimated vocational mismatch elasticities with Clustered Standard Errors to derive valid policy multipliers.",
            id: "Mengestimasi elastisitas mismatch vokasi dengan Clustered Standard Errors untuk memperoleh pengganda kebijakan yang valid.",
          },
        },
        {
          step: "04",
          title: { en: "Power BI DAX What-If Engine", id: "Mesin What-If DAX Power BI" },
          detail: {
            en: "Embedded econometric coefficients directly into Power BI DAX measures so planners can simulate 3 policy levers with 95% confidence bands.",
            id: "Menanamkan koefisien ekonometrika langsung ke measure DAX Power BI untuk simulasi 3 tuas kebijakan berselang kepercayaan 95%.",
          },
        },
      ],
      impact: [
        {
          en: "Bridged rigorous Python panel econometrics directly into an interactive executive Power BI simulator.",
          id: "Menjembatani ekonometrika panel Python langsung ke simulator Power BI eksekutif yang interaktif.",
        },
        {
          en: "Enabled district-specific vocational targeting across all 35 Central Java regencies/cities.",
          id: "Memungkinkan penargetan program vokasi spesifik klaster di seluruh 35 kab/kota Jawa Tengah.",
        },
      ],
      takeaway: {
        en: "Embedding statistical confidence intervals inside BI What-If sliders prevents decision-makers from over-interpreting point estimates.",
        id: "Menyematkan selang kepercayaan statistik di dalam slider What-If BI mencegah pengambil keputusan salah menafsirkan estimasi titik.",
      },
    },
  },
  {
    id: "umkm-credit-collectibility",
    categories: ["credit-ml"],
    year: "2026",
    event: {
      en: "Data Mining Capstone Research · Universitas Diponegoro",
      id: "Riset Capstone Data Mining · Universitas Diponegoro",
    },
    badge: { en: "98.4% Bayes Oracle", id: "98,4% Batas Oracle" },
    badgeTone: "gold",
    title: "UMKM Credit Collectibility ML",
    subtitle: {
      en: "Dual-Scenario Leak-Free Loan Classification & Exact Bayes Expected-F1",
      id: "Klasifikasi Kolektibilitas Kredit UMKM Dua Skenario Bebas Leakage",
    },
    summary: {
      en: "Dual-scenario credit risk pipeline on 3,000 UMKM loans (locked 2,400/600 split) contrasting pre-disbursement underwriting (GeoPoE 3-Model Ensemble + Exact Bayes Expected-F1) against active monitoring (CatBoost, 100% locked test).",
      id: "Pipeline risiko kredit dua skenario pada 3.000 pinjaman UMKM (split terkunci 2.400/600) yang memisahkan underwriting pra-pencairan (Ensemble GeoPoE + Exact Bayes Expected-F1) dan pemantauan berjalan (CatBoost, 100% uji terkunci).",
    },
    metrics: [
      { value: "0.8932", label: { en: "Pre-Disb Test AUC", id: "Test ROC-AUC Pra-Cair" } },
      { value: "1.00%", label: { en: "Extreme Class Error", id: "Error Ekstrem Terendah" } },
      { value: "0.9914", label: { en: "Active CV F1-Macro", id: "CV F1-Macro Berjalan" } },
    ],
    methods: ["CatBoost & XGBoost", "Ordinal Probit", "GeoPoE Ensemble", "Exact Bayes F1", "Leakage Audit"],
    coverImage: "/projects/umkm-diagnostics.png",
    gallery: [
      {
        src: "/projects/umkm-diagnostics.png",
        caption: {
          en: "Locked 600-loan test set diagnostics: confusion structure, ROC-AUC 0.8932, and 1.00% extreme error rate.",
          id: "Diagnostik uji terkunci 600 pinjaman: matriks kebingungan, ROC-AUC 0,8932, dan error ekstrem 1,00%.",
        },
      },
      {
        src: "/projects/umkm-comparison.png",
        caption: {
          en: "25-fold repeated stratified CV comparison reaching 98.4% of the theoretical Bayes Oracle ceiling.",
          id: "Komparasi 25-fold repeated stratified CV yang mencapai 98,4% batas teoritis Bayes Oracle.",
        },
      },
      {
        src: "/projects/umkm-active.png",
        caption: {
          en: "Scenario B (Active Monitoring): Tuned CatBoost achieving 15-fold CV F1-Macro 0.9914 and 100% locked test accuracy.",
          id: "Skenario B (Pinjaman Berjalan): CatBoost mencapai 15-fold CV F1-Macro 0,9914 dan akurasi uji 100%.",
        },
      },
    ],
    repoStatus: {
      en: "Capstone Dossier · Code on Request",
      id: "Riset Capstone · Kode Tersedia",
    },
    caseStudy: {
      problem: {
        en: "Many credit-scoring models unknowingly include post-disbursement penalty features during loan origination, producing inflated validation scores that collapse in real pre-approval deployment.",
        id: "Banyak model kredit secara tidak sadar memasukkan fitur denda pasca-pencairan pada tahap persetujuan awal, sehingga skor validasi tampak tinggi tetapi gagal saat diterapkan di lapangan.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "Leakage & DGP Audit", id: "Audit Kebocoran & DGP" },
          detail: {
            en: "Audited 3,000 UMKM loans, locked an untouched 600-loan test set, and explicitly separated Pre-Disbursement (Scenario A) from Active Monitoring (Scenario B).",
            id: "Mengaudit 3.000 pinjaman UMKM, mengunci 600 data uji, serta memisahkan secara tegas Skenario Pra-Pencairan (A) dan Pemantauan Berjalan (B).",
          },
        },
        {
          step: "02",
          title: { en: "GeoPoE 3-Model Ensemble", id: "Ensemble GeoPoE 3-Model" },
          detail: {
            en: "Combined Ordinal Probit (0.50), XGBoost (0.25), and Random Forest (0.25) under 25-fold repeated stratified cross-validation.",
            id: "Menggabungkan Ordinal Probit (0,50), XGBoost (0,25), dan Random Forest (0,25) dengan 25-fold repeated stratified CV.",
          },
        },
        {
          step: "03",
          title: { en: "Exact Bayes Expected-F1", id: "Keputusan Exact Bayes Expected-F1" },
          detail: {
            en: "Applied exact decision-theoretic threshold optimization to reach CV F1-Macro 0.7258 (98.4% of Bayes Oracle) while keeping severe misclassification at 1.00%.",
            id: "Menerapkan optimasi keputusan Exact Bayes Expected-F1 hingga mencapai CV F1-Macro 0,7258 (98,4% Oracle) dan error ekstrem hanya 1,00%.",
          },
        },
        {
          step: "04",
          title: { en: "Active Monitoring CatBoost", id: "CatBoost Pemantauan Aktif" },
          detail: {
            en: "Benchmarked 8 models for live portfolio surveillance; regularized CatBoost reached 15-fold CV F1-Macro 0.9914 and 600/600 locked test accuracy.",
            id: "Membandingkan 8 model untuk pemantauan aktif; CatBoost terregularisasi mencatat 15-fold CV F1-Macro 0,9914 dan 600/600 benar pada uji terkunci.",
          },
        },
      ],
      impact: [
        {
          en: "Eliminated target leakage completely while delivering realistic pre-disbursement underwriting accuracy (Test ROC-AUC 0.8932).",
          id: "Menghilangkan kebocoran target secara total sekaligus menjaga akurasi underwriting pra-pencairan yang realistis (Test ROC-AUC 0,8932).",
        },
        {
          en: "Kept extreme Lancar-vs-Macet classification errors down to just 1.00% on the untouched 600-loan test set.",
          id: "Menekan kesalahan ekstrem (Lancar vs Macet) hingga hanya 1,00% pada 600 pinjaman uji terkunci.",
        },
      ],
      takeaway: {
        en: "Separating origination vs. monitoring feature availability is the single most consequential safeguard in applied credit ML.",
        id: "Pemisahan ketersediaan fitur antara tahap pengajuan dan pemantauan berjalan adalah pengaman terpenting dalam credit ML terapan.",
      },
    },
  },
  {
    id: "credit-card-churn",
    categories: ["credit-ml"],
    year: "2026",
    event: {
      en: "Banking Analytics & Data Mining · Team 4",
      id: "Analitik Perbankan & Data Mining · Tim 4",
    },
    title: "Credit Card Churn Prediction",
    subtitle: {
      en: "Leak-Free Retention Modeling, Train-Only SMOTE & Odds Ratio Drivers",
      id: "Prediksi Churn Kartu Kredit Bebas Leakage, SMOTE Train-Only & Odds Ratio",
    },
    summary: {
      en: "Built a disciplined churn prediction pipeline on 10,127 banking customers with VIF pruning, IQR Winsorizing, and train-only SMOTE. Random Forest achieved 95.06% accuracy and 0.9829 ROC-AUC while cutting false alarms by 81.77%.",
      id: "Membangun pipeline prediksi churn pada 10.127 nasabah perbankan dengan seleksi VIF, IQR Winsorizing, dan SMOTE khusus data latih. Random Forest mencapai akurasi 95,06%, ROC-AUC 0,9829, serta memangkas false alarm 81,77%.",
    },
    metrics: [
      { value: "0.9829", label: { en: "Test ROC-AUC", id: "Test ROC-AUC" } },
      { value: "95.06%", label: { en: "Classification Acc", id: "Akurasi Klasifikasi" } },
      { value: "-81.77%", label: { en: "False Alarm Reduction", id: "Penurunan False Alarm" } },
    ],
    methods: ["Random Forest", "Logistic Regression", "Train-Only SMOTE", "VIF Audit", "Odds Ratio"],
    coverImage: "/projects/churn-roc.png",
    gallery: [
      {
        src: "/projects/churn-roc.png",
        caption: {
          en: "ROC and Precision-Recall curves comparing Random Forest (AUC 0.9829) against Logistic Regression.",
          id: "Kurva ROC dan Precision-Recall membandingkan Random Forest (AUC 0,9829) vs Regresi Logistik.",
        },
      },
      {
        src: "/projects/churn-drivers.png",
        caption: {
          en: "Feature importance and interpretable Odds Ratio churn drivers guiding targeted bank retention spend.",
          id: "Feature importance dan Odds Ratio pendorong churn untuk menargetkan anggaran retensi bank.",
        },
      },
    ],
    repoUrl: "https://github.com/JyxLabs/credit-card-churn-prediction",
    repoLabel: { en: "Team Repository", id: "Repositori Tim" },
    caseStudy: {
      problem: {
        en: "Unnecessary retention incentives sent to loyal cardholders drain marketing budgets, while missed churners erode high-margin revolving credit revenue.",
        id: "Insentif retensi yang salah sasaran ke nasabah loyal menguras anggaran pemasaran, sementara nasabah churn yang luput menggerus pendapatan kartu kredit.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "Multicollinearity & Outlier Prep", id: "Audit Multikolinearitas & Outlier" },
          detail: {
            en: "Audited 10,127 banking customer profiles (31 engineered features) with VIF collinearity removal and IQR Winsorizing.",
            id: "Mengaudit 10.127 profil nasabah (31 fitur) menggunakan penghapusan multikolinearitas VIF dan IQR Winsorizing.",
          },
        },
        {
          step: "02",
          title: { en: "Strict Train-Only SMOTE", id: "SMOTE Khusus Data Latih" },
          detail: {
            en: "Applied SMOTE exclusively inside the training split (8,101 → 13,598 rows) so test evaluation remained 100% synthetic-free.",
            id: "Menerapkan SMOTE secara ketat hanya pada data latih (8.101 → 13.598 baris) agar data uji tetap murni tanpa sampel sintetis.",
          },
        },
        {
          step: "03",
          title: { en: "Benchmark & Interpretability", id: "Benchmark & Interpretabilitas" },
          detail: {
            en: "Paired Random Forest predictive power (95.06% acc, 80.62% recall) with Logistic Regression Odds Ratios for business explainability.",
            id: "Memadukan akurasi Random Forest (95,06%, recall 80,62%) dengan Odds Ratio Regresi Logistik untuk interpretasi bisnis.",
          },
        },
      ],
      impact: [
        {
          en: "Cut false-alarm retention campaigns by 81.77% compared to baseline Logistic Regression.",
          id: "Memangkas kampanye retensi salah sasaran (false alarm) sebesar 81,77% dibanding baseline Regresi Logistik.",
        },
        {
          en: "Estimated USD 8,300 in net retention savings on the holdout test sample alone.",
          id: "Menghasilkan estimasi penghematan retensi sebesar USD 8.300 pada sampel uji saja.",
        },
      ],
      takeaway: {
        en: "Pairing non-linear tree accuracy with Odds Ratio driver diagnostics satisfies both risk-model performance and stakeholder transparency.",
        id: "Memadukan akurasi model pohon non-linier dengan diagnostik Odds Ratio memenuhi target performa sekaligus transparansi pemangku kepentingan.",
      },
    },
  },
  {
    id: "cervical-cancer-risk",
    categories: ["dashboards", "policy-health"],
    year: "2026",
    event: {
      en: "Clinical Risk Analytics & Google Looker Studio",
      id: "Analitik Risiko Klinis & Google Looker Studio",
    },
    badge: { en: "Live Looker Studio", id: "Looker Studio Live" },
    badgeTone: "emerald",
    title: "Cervical Cancer Risk Analytics",
    subtitle: {
      en: "2-Page Google Looker Studio Dashboard & Zero-Leakage Biopsy Classification",
      id: "Dashboard Google Looker Studio 2 Halaman & Klasifikasi Biopsi Bebas Leakage",
    },
    summary: {
      en: "Audited 858 UCI clinical records under severe 14.6:1 class imbalance (6.41% positive biopsy), pruning 17 extreme-missing and screening-proxy leakage features. Paired a zero-leakage CART/NB/SVM benchmark with a live 2-page Google Looker Studio dashboard.",
      id: "Mengaudit 858 rekam medis UCI dengan ketimpangan kelas ekstrem 14,6:1 (6,41% biopsi positif) dengan memangkas 17 fitur leakage dan missing ekstrem. Dilengkapi benchmark CART/NB/SVM dan dashboard Looker Studio 2 halaman.",
    },
    metrics: [
      { value: "858", label: { en: "UCI Clinical Patients", id: "Rekam Pasien UCI" } },
      { value: "11.40%", label: { en: "Biopsy Risk (>5yr HC)", id: "Risiko Biopsi (>5th KB)" } },
      { value: "86.63%", label: { en: "CART Test Accuracy", id: "Akurasi Uji CART" } },
    ],
    methods: ["Google Looker Studio", "Python & Scikit-Learn", "CART Decision Tree", "Linear SVM", "Leakage Pruning"],
    coverImage: "/projects/cervical-dashboard-page1.png",
    gallery: [
      {
        src: "/projects/cervical-dashboard-page1.png",
        caption: {
          en: "Looker Studio Page 1 — Demographics & Lifestyle Risk Profile across 858 patients (11.40% biopsy risk for >5yr hormonal contraceptive users).",
          id: "Looker Studio Halaman 1 — Demografi & Faktor Risiko pada 858 pasien (risiko biopsi 11,40% pada pengguna KB hormonal >5 tahun).",
        },
      },
      {
        src: "/projects/cervical-dashboard-page2.png",
        caption: {
          en: "Looker Studio Page 2 — Clinical History, STD/HIV risk breakdown, and 4 Screening Tests concordance vs. Gold Standard Biopsy.",
          id: "Looker Studio Halaman 2 — Riwayat Klinis, risiko STD/HIV, dan kesesuaian 4 Tes Skrining terhadap Gold Standard Biopsi.",
        },
      },
      {
        src: "/projects/cervical-eval.png",
        caption: {
          en: "Zero-leakage clinical benchmark comparing CART Decision Tree (86.63% acc, 0.6920 AUC), Gaussian NB, and Linear SVM.",
          id: "Benchmark klinis bebas leakage membandingkan CART (akurasi 86,63%, AUC 0,6920), Gaussian NB, dan Linear SVM.",
        },
      },
      {
        src: "/projects/cervical-pipeline.svg",
        caption: {
          en: "Clinical auditing, proxy-leakage removal, imbalanced evaluation, and Looker Studio reporting pipeline.",
          id: "Pipeline audit klinis, penghapusan fitur proxy leakage, evaluasi imbalanced, dan pelaporan Looker Studio.",
        },
      },
    ],
    liveUrl:
      "https://lookerstudio.google.com/reporting/c6404e04-f2cd-4185-ba95-4f1be00b59a9/page/AscDG",
    liveLabel: { en: "Open Looker Studio", id: "Buka Looker Studio" },
    repoUrl: "https://github.com/dzakysaswitra/cervical-cancer-risk-analytics",
    caseStudy: {
      problem: {
        en: "Clinical datasets frequently leak concurrent diagnostic tests (Hinselmann, Schiller, Citology) into biopsy prediction models, overstating real pre-screening triage capability.",
        id: "Dataset klinis sering membocorkan hasil tes diagnostik sejalan (Hinselmann, Schiller, Sitologi) ke model prediksi biopsi sehingga melebih-lebihkan kemampuan skrining awal.",
      },
      pipeline: [
        {
          step: "01",
          title: { en: "Proxy-Leakage & Missing Audit", id: "Audit Proxy-Leakage & Missing" },
          detail: {
            en: "Audited 36 attributes across 858 patients and pruned 17 extreme-missing, zero-variance, and concurrent screening-proxy features.",
            id: "Mengaudit 36 atribut pada 858 pasien dan memangkas 17 fitur missing ekstrem, varians nol, serta proxy skrining sejalan.",
          },
        },
        {
          step: "02",
          title: { en: "Imbalanced Clinical Benchmark", id: "Benchmark Klinis Imbalanced" },
          detail: {
            en: "Evaluated CART Decision Tree, Gaussian Naive Bayes, and Linear SVM under 14.6:1 class imbalance with positive-class recall focus.",
            id: "Mengevaluasi CART Decision Tree, Gaussian Naive Bayes, dan Linear SVM pada ketimpangan kelas 14,6:1 dengan fokus recall kelas positif.",
          },
        },
        {
          step: "03",
          title: { en: "2-Page Looker Studio Dashboard", id: "Dashboard Looker Studio 2 Halaman" },
          detail: {
            en: "Built an interactive cohort risk explorer surfacing elevated biopsy risk (11.40% vs 6.27%) among patients with >5 years hormonal contraceptive duration.",
            id: "Membangun penjelajah risiko kohort interaktif yang menyoroti kenaikan risiko biopsi (11,40% vs 6,27%) pada pengguna kontrasepsi hormonal >5 tahun.",
          },
        },
      ],
      impact: [
        {
          en: "CART Decision Tree led the leak-free benchmark with 86.63% accuracy, 0.6920 ROC-AUC, 0.6145 Macro-F1, and 45.45% positive recall.",
          id: "CART Decision Tree memimpin benchmark bebas leakage dengan akurasi 86,63%, ROC-AUC 0,6920, Macro-F1 0,6145, dan recall positif 45,45%.",
        },
        {
          en: "Delivered an accessible clinical cohort dashboard live on Google Looker Studio.",
          id: "Menghadirkan dashboard kohort klinis yang mudah diakses langsung melalui Google Looker Studio.",
        },
      ],
      takeaway: {
        en: "Honest clinical ML begins by removing concurrent test proxies so screening models reflect real upstream patient risk.",
        id: "Machine learning klinis yang jujur dimulai dengan membuang proxy tes lanjutan agar model mencerminkan risiko pasien di tahap skrining awal.",
      },
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kppbc-tanjung-emas",
    period: { en: "Jul 2026 – Aug 2026", id: "Jul 2026 – Agu 2026" },
    role: {
      en: "Treasury Section Intern",
      id: "Pemagang — Seksi Perbendaharaan",
    },
    organization: "KPPBC TMP Tanjung Emas (Direktorat Jenderal Bea dan Cukai)",
    division: {
      en: "Ministry of Finance · Customs & Excise Office",
      id: "Kementerian Keuangan RI · Kantor Pengawasan & Pelayanan Bea dan Cukai",
    },
    location: "Semarang, Indonesia",
    summary: {
      en: "Executed multi-year state revenue data consolidation, billing verification, and statutory reporting inside the Treasury Section.",
      id: "Menangani konsolidasi data penerimaan negara multi-tahun, verifikasi dokumen tagihan, dan penyusunan laporan tahunan di Seksi Perbendaharaan.",
    },
    bullets: [
      {
        en: "Consolidated fragmented multi-file Excel treasury transaction records into a single clean, structured master dataset.",
        id: "Melakukan konsolidasi berbagai file Excel transaksi perbendaharaan menjadi satu master dataset yang terstruktur.",
      },
      {
        en: "Processed 5 years of historical treasury archives and compiled the unit's official physical (hardfile) Annual Year-End Report.",
        id: "Mengolah data historis 5 tahun terakhir dan menyusun dokumen fisik (hardfile) Laporan Akhir Tahun unit kerja.",
      },
      {
        en: "Validated STPNP notices against state-revenue billing codes to ensure strict accuracy across taxpayer billing records.",
        id: "Memvalidasi kesesuaian dokumen STPNP dengan kode billing penerimaan negara untuk memastikan akurasi data tagihan.",
      },
      {
        en: "Managed official billing notice administration and dispatch to service users/taxpayers in compliance with institutional SOPs.",
        id: "Mengelola administrasi dan ekspedisi surat tagihan resmi kepada wajib bayar / pengguna jasa sesuai SOP.",
      },
    ],
    tags: ["Master Dataset Consolidation", "5-Year Archive Audit", "STPNP & Billing Validation", "Excel Operations"],
  },
];

export const ORGANIZATION_TREES: OrganizationTree[] = [
  {
    name: "Biro Olahraga dan Seni Statistika (BIOSS)",
    shortName: "BIOSS Statistika UNDIP",
    location: "Semarang, Indonesia",
    overallPeriod: { en: "Nov 2024 – Present", id: "Nov 2024 – Sekarang" },
    roles: [
      {
        title: { en: "Head of Badminton Division", id: "Ketua Divisi Badminton" },
        period: { en: "Feb 2025 – Present", id: "Feb 2025 – Sekarang" },
        current: true,
        bullets: [
          {
            en: "Lead division members in planning and executing the full annual badminton work program across the Statistics department.",
            id: "Memimpin dan mengarahkan anggota divisi dalam merencanakan serta mengeksekusi seluruh program kerja divisi badminton selama satu periode.",
          },
          {
            en: "Oversee weekly training operations, venue booking budgets, and sports equipment inventory.",
            id: "Mengawasi operasional rutin divisi meliputi jadwal latihan, pengelolaan penyewaan lapangan, dan inventaris olahraga.",
          },
          {
            en: "Hold full operational responsibility for StatMinton, the department's inter-batch badminton tournament.",
            id: "Bertanggung jawab penuh atas penyelenggaraan turnamen badminton internal antarangkatan (StatMinton).",
          },
        ],
      },
      {
        title: { en: "Staff — Futsal Division", id: "Staf — Divisi Futsal" },
        period: { en: "Nov 2024 – Dec 2025", id: "Nov 2024 – Des 2025" },
        bullets: [
          {
            en: "Coordinated weekly training schedules, court reservations, and equipment readiness for the Statistics futsal team.",
            id: "Mengkoordinasikan jadwal latihan rutin mingguan, penyewaan lapangan, serta kesiapan inventaris tim futsal.",
          },
          {
            en: "Co-organized and ran match operations for Liga Stat, the inter-batch internal futsal tournament.",
            id: "Menyelenggarakan dan mengelola jalannya turnamen futsal internal antarangkatan (Liga Stat).",
          },
        ],
      },
    ],
  },
];

export const COMMITTEES: CommitteeItem[] = [
  {
    name: "Dokter Data 2025",
    role: { en: "Logistics & First Aid Staff", id: "Staf Divisi Logistik & P3K" },
    period: { en: "May – Sep 2025", id: "Mei – Sep 2025" },
    domain: { en: "National Data Event", id: "Kompetisi Data Nasional" },
    summary: {
      en: "Conducted competitor hotel accommodation surveys and served as technical breakout-room operator for the DHSO competition and opening ceremony.",
      id: "Melakukan survei hotel penginapan peserta lomba serta bertugas sebagai operator breakout room sesi DHSO dan pembukaan acara.",
    },
  },
  {
    name: "Statistic Back to Society (SBS) 2025",
    role: { en: "Field Coordinator (Korlap)", id: "Staf Koordinator Lapangan (Korlap)" },
    period: { en: "Mar – Oct 2025", id: "Mar – Okt 2025" },
    domain: { en: "Environment · Mangrove", id: "Lingkungan · Mangrove" },
    summary: {
      en: "Surveyed mangrove planting sites for safety readiness, structured participant grouping/schedules, and coordinated fleet mobilization.",
      id: "Melakukan survei kesiapan lokasi penanaman mangrove, mengatur pembagian kelompok, serta mengelola mobilisasi armada peserta.",
    },
  },
  {
    name: "Suksesi Himasta 2025",
    role: { en: "Logistics Staff", id: "Staf Divisi Logistik" },
    period: { en: "Oct – Nov 2025", id: "Okt – Nov 2025" },
    domain: { en: "Student Governance", id: "Demokrasi Kampus" },
    summary: {
      en: "Prepared candidate debate venues, managed candidate administrative dossier procurement, and maintained full event logistics inventory.",
      id: "Menyiapkan venue debat kandidat, mengelola pengadaan berkas administrasi calon, dan menginventarisasi seluruh logistik pemilihan.",
    },
  },
  {
    name: "PORSS × SGT 2025",
    role: { en: "Logistics Staff", id: "Staf Divisi Logistik" },
    period: { en: "May – Jul 2025", id: "Mei – Jul 2025" },
    domain: { en: "Sports & Arts Festival", id: "Olahraga & Seni" },
    summary: {
      en: "Managed cross-division equipment procurement, technical venue readiness, and on-time delivery across sports and arts showcases.",
      id: "Mengelola pengadaan perlengkapan lintas divisi, kelayakan teknis venue, dan distribusi tepat waktu sepanjang rangkaian acara.",
    },
  },
  {
    name: "Main Angkatan 2024",
    role: { en: "Logistics & Facilitator", id: "Logistik & Fasilitator" },
    period: { en: "Oct 2024", id: "Okt 2024" },
    domain: { en: "Student Bonding", id: "Pembinaan Angkatan" },
    summary: {
      en: "Coordinated event equipment mobilization while facilitating small-group communication and engagement sessions.",
      id: "Mengkoordinasikan mobilisasi perlengkapan acara sekaligus memandu dinamika kelompok dan komunikasi antarpeserta.",
    },
  },
  {
    name: "Social Project (SOSPRO) 2024",
    role: { en: "Logistics Staff", id: "Staf Divisi Logistik" },
    period: { en: "Oct 2024", id: "Okt 2024" },
    domain: { en: "Community Service", id: "Pengabdian Sosial" },
    summary: {
      en: "Procured and distributed field supplies across divisions to keep community outreach operations running smoothly.",
      id: "Menyediakan dan mendistribusikan perlengkapan lapangan lintas divisi demi kelancaran kegiatan pengabdian masyarakat.",
    },
  },
];

export const AWARD_GROUPS: AwardYearGroup[] = [
  {
    year: "2026",
    items: [
      {
        title: {
          en: "3rd Place — Dashboard Analysis Competition (Gelar Rasa 2026)",
          id: "Juara 3 — Dashboard Analysis Competition (Gelar Rasa 2026)",
        },
        issuer: "HIMASADA · UPN \"Veteran\" Jawa Timur",
        date: { en: "Nov 2026", id: "Nov 2026" },
        highlight: true,
        note: { en: "Team BigDonss · Roots to Clarity", id: "Team BigDonss · Roots to Clarity" },
      },
      {
        title: {
          en: "Competitor — AI & Coding Dashboard Challenge 2026",
          id: "Peserta — AI & Coding Dashboard Challenge 2026",
        },
        issuer: "FST UIN Raden Intan Lampung",
        date: { en: "Dec 2026", id: "Des 2026" },
        note: { en: "NapasNusa · 38-Province Air Exposure Radar", id: "NapasNusa · Radar Paparan Udara 38 Provinsi" },
      },
      {
        title: {
          en: "Competitor — Data Science Competition (DSC LOGIKA UI 2026)",
          id: "Peserta — Data Science Competition (DSC LOGIKA UI 2026)",
        },
        issuer: "Universitas Indonesia",
        date: { en: "2026", id: "2026" },
        note: { en: "Quad-Engine Credit Scoring · OOF KS ≥ 0.5270", id: "Quad-Engine Credit Scoring · OOF KS ≥ 0,5270" },
      },
      {
        title: {
          en: "Competitor — Dashboard Analytics Competition (DAC Data Slayer 4.0)",
          id: "Peserta — Dashboard Analytics Competition (DAC Data Slayer 4.0)",
        },
        issuer: "Telkom University Purwokerto",
        date: { en: "Oct – Nov 2026", id: "Okt – Nov 2026" },
        note: { en: "KOMPAS TERDIDIK · Power BI & Panel Econometrics", id: "KOMPAS TERDIDIK · Power BI & Ekonometrika Panel" },
      },
      {
        title: {
          en: "Competitor — Airlangga Statistics Essay Competition (ASEC 2026)",
          id: "Peserta — Airlangga Statistics Essay Competition (ASEC 2026)",
        },
        issuer: "Universitas Airlangga",
        date: { en: "Sep 2026", id: "Sep 2026" },
        note: { en: "SINTESIS JATIM · FPCM Stunting Web GIS", id: "SINTESIS JATIM · Web GIS FPCM Stunting" },
      },
      {
        title: {
          en: "Competitor — National Statistics Competition (NSC 2026)",
          id: "Peserta — National Statistics Competition (NSC 2026)",
        },
        issuer: "National Olympiad",
        date: { en: "Aug 2026", id: "Agu 2026" },
        note: { en: "Probability, Mathematical Statistics & Inference", id: "Teori Peluang, Statistika Matematika & Inferensi" },
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        title: {
          en: "Competitor — Big Data Challenge (BDC 2025)",
          id: "Peserta — Lomba Big Data Challenge (BDC 2025)",
        },
        issuer: "National Data Competition",
        date: { en: "Sep 2025", id: "Sep 2025" },
        note: { en: "End-to-End Preprocessing & Predictive Classification", id: "Preprocessing & Pemodelan Klasifikasi Prediktif" },
      },
    ],
  },
  {
    year: "2023",
    items: [
      {
        title: {
          en: "School Representative — National Science Olympiad (OSN-K Mathematics)",
          id: "Perwakilan Sekolah — Olimpiade Sains Nasional (OSN-K Matematika)",
        },
        issuer: "Kemendikbudristek · Solok Selatan",
        date: { en: "2023", id: "2023" },
      },
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "Unleashing the Power of AI Agents",
    issuer: "IBM SkillsBuild",
    date: { en: "Jul 2026", id: "Jul 2026" },
    credentialId: "ALM-COURSE_3825456",
    image: "/certs/ibm-ai-agents.png",
    verifyUrl: "https://skills.yourlearning.ibm.com/certificate/ALM-COURSE_3825456",
    category: "certification",
  },
  {
    title: "Classifying Data Using IBM Granite",
    issuer: "IBM SkillsBuild",
    date: { en: "Jul 2026", id: "Jul 2026" },
    credentialId: "ALM-COURSE_4058910",
    image: "/certs/ibm-granite-classifying-data.png",
    verifyUrl: "https://skills.yourlearning.ibm.com/certificate/ALM-COURSE_4058910",
    category: "certification",
  },
  {
    title: "Getting Started with Data (Credential)",
    issuer: "IBM SkillsBuild",
    date: { en: "Jul 2026", id: "Jul 2026" },
    credentialId: "PLAN-14F2691E3A32",
    image: "/certs/ibm-getting-started-data.png",
    verifyUrl: "https://skills.yourlearning.ibm.com/certificate/PLAN-14F2691E3A32",
    category: "certification",
  },
  {
    title: "Introduction to SQL",
    issuer: "DataCamp",
    date: { en: "Jun 2025", id: "Jun 2025" },
    credentialId: "#41,118,242",
    image: "/certs/datacamp-sql.png",
    category: "certification",
  },
  {
    title: "Power BI Dashboard Training (TSS Umum)",
    issuer: "Statistics Dept. UNDIP",
    date: { en: "Sep 2025", id: "Sep 2025" },
    category: "training",
  },
  {
    title: "SPSS Regression & LKMM-PD Leadership",
    issuer: "Statistics Dept. UNDIP",
    date: { en: "2024", id: "2024" },
    category: "training",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Universitas Diponegoro",
    degree: { en: "B.S. in Statistics (S1 Statistika)", id: "S1 Statistika — Fakultas Sains & Matematika" },
    period: { en: "Jul 2024 – Present", id: "Jul 2024 – Sekarang" },
    score: "3.90",
    scoreMax: "/ 4.00",
    scoreLabel: { en: "Cumulative GPA", id: "Indeks Prestasi Kumulatif (IPK)" },
    highlights: [
      {
        en: "Core focus in Quantitative Risk Modeling, Time Series Forecasting, Multivariate Analysis, and Applied Machine Learning.",
        id: "Fokus utama pada Pemodelan Risiko Kuantitatif, Peramalan Deret Waktu, Analisis Multivariat, dan Machine Learning Terapan.",
      },
      {
        en: "Active across national data competitions (3rd Place Gelar Rasa 2026, LOGIKA UI, DAC Data Slayer, ASEC) and BIOSS leadership.",
        id: "Aktif di kompetisi analisis data nasional (Juara 3 Gelar Rasa 2026, LOGIKA UI, DAC Data Slayer, ASEC) serta kepemimpinan BIOSS.",
      },
    ],
  },
  {
    institution: "SMAN 3 Solok Selatan",
    degree: { en: "Natural Sciences Track (IPA)", id: "Jurusan Ilmu Pengetahuan Alam (IPA)" },
    period: { en: "Jul 2021 – May 2024", id: "Jul 2021 – Mei 2024" },
    score: "92",
    scoreMax: "/ 100",
    scoreLabel: { en: "Final Graduation Grade", id: "Nilai Akhir Kelulusan" },
    highlights: [
      {
        en: "Selected as official school representative for the 2023 District National Science Olympiad (OSN-K) in Mathematics.",
        id: "Terpilih sebagai perwakilan resmi sekolah pada Olimpiade Sains Nasional tingkat Kabupaten (OSN-K) Bidang Matematika 2023.",
      },
      {
        en: "Built strong analytical foundations in calculus, combinatorics, and probabilistic reasoning.",
        id: "Membangun fondasi analitis yang kuat pada kalkulus, kombinatorika, dan penalaran probabilistik.",
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: { en: "Statistical Modeling & ML", id: "Pemodelan Statistik & ML" },
    items: [
      {
        name: "LightGBM, XGBoost & CatBoost",
        evidence: {
          en: "DSC LOGIKA UI (KS ≥ 0.5270) & UMKM Credit ML (0.9914 F1)",
          id: "DSC LOGIKA UI (KS ≥ 0,5270) & UMKM Credit ML (0,9914 F1)",
        },
        evidenceProjectId: "logika-credit-scoring",
      },
      {
        name: "Ordinal Probit & Exact Bayes F1",
        evidence: {
          en: "UMKM Credit Collectibility (98.4% Bayes Oracle)",
          id: "UMKM Credit Collectibility (98,4% batas Oracle)",
        },
        evidenceProjectId: "umkm-credit-collectibility",
      },
      {
        name: "Panel Econometrics (REM) & K-Medoids",
        evidence: {
          en: "KOMPAS TERDIDIK · 35 Central Java districts",
          id: "KOMPAS TERDIDIK · 35 kab/kota Jawa Tengah",
        },
        evidenceProjectId: "kompas-terdidik",
      },
      {
        name: "Fuzzy Possibilistic C-Means (FPCM)",
        evidence: {
          en: "SINTESIS JATIM · 38 East Java regencies (2021–2024)",
          id: "SINTESIS JATIM · 38 kab/kota Jawa Timur (2021–2024)",
        },
        evidenceProjectId: "sintesis-jatim",
      },
      {
        name: "Leak-Free Validation & Imbalanced ML",
        evidence: {
          en: "Credit Churn (0.9829 AUC) & Cervical Cancer (14.6:1)",
          id: "Credit Churn (0,9829 AUC) & Kanker Serviks (14,6:1)",
        },
        evidenceProjectId: "credit-card-churn",
      },
    ],
  },
  {
    title: { en: "Dashboards & Decision BI", id: "Dashboard & Decision BI" },
    items: [
      {
        name: "React, TypeScript & Apache ECharts",
        evidence: {
          en: "Roots to Clarity (Gelar Rasa) & NapasNusa (38 Prov)",
          id: "Roots to Clarity (Gelar Rasa) & NapasNusa (38 Prov)",
        },
        evidenceProjectId: "roots-to-clarity",
      },
      {
        name: "Power BI & What-If DAX Simulators",
        evidence: {
          en: "KOMPAS TERDIDIK (3-lever 95% CI simulator)",
          id: "KOMPAS TERDIDIK (simulator 3 tuas 95% CI)",
        },
        evidenceProjectId: "kompas-terdidik",
      },
      {
        name: "Leaflet Web GIS & Spatial Mapping",
        evidence: {
          en: "SINTESIS JATIM (5-module live Netlify app)",
          id: "SINTESIS JATIM (aplikasi live 5 modul di Netlify)",
        },
        evidenceProjectId: "sintesis-jatim",
      },
      {
        name: "Google Looker Studio & Tableau",
        evidence: {
          en: "Cervical Cancer 2-page clinical risk dashboard",
          id: "Dashboard risiko klinis Kanker Serviks 2 halaman",
        },
        evidenceProjectId: "cervical-cancer-risk",
      },
      {
        name: "Executive Data Storytelling",
        evidence: {
          en: "National finals decks & KPPBC Annual Report",
          id: "Presentasi final nasional & Laporan Tahunan KPPBC",
        },
        evidenceHref: "#experience",
      },
    ],
  },
  {
    title: { en: "Languages & Analytics Stack", id: "Bahasa & Perangkat Analitik" },
    items: [
      {
        name: "Python (Scikit-Learn, Statsmodels, Pandas)",
        evidence: {
          en: "LOGIKA UI, UMKM ML, Churn, Cervical & KOMPAS",
          id: "LOGIKA UI, UMKM ML, Churn, Serviks & KOMPAS",
        },
        evidenceProjectId: "logika-credit-scoring",
      },
      {
        name: "R Statistical Computing",
        evidence: {
          en: "SINTESIS JATIM FPCM, Time Series & Multivariate Labs",
          id: "FPCM SINTESIS JATIM, Deret Waktu & Multivariat",
        },
        evidenceProjectId: "sintesis-jatim",
      },
      {
        name: "SQL (DataCamp Certified)",
        evidence: {
          en: "Relational querying & cohort extraction (#41,118,242)",
          id: "Query relasional & ekstraksi kohort (#41,118,242)",
        },
        evidenceHref: "#awards",
      },
      {
        name: "Microsoft Excel (Consolidation & Audit)",
        evidence: {
          en: "KPPBC Tanjung Emas 5-year treasury dataset",
          id: "Dataset perbendaharaan 5 tahun KPPBC Tanjung Emas",
        },
        evidenceHref: "#experience",
      },
      {
        name: "SPSS, Minitab, EViews & Git/GitHub",
        evidence: {
          en: "Statistical inference, econometrics & open-source repos",
          id: "Inferensi statistik, ekonometrika & repo open-source",
        },
        evidenceHref: SITE_META.github,
      },
    ],
  },
];
