// ===========================
// Portfolio Data Constants
// ===========================

export const personalInfo = {
  name: "Yuliagus M. Yunus",
  nickname: "Agus",
  brand: "MieAyammm",
  title: "Front-End Web Developer, Content Creator & Creative Talent",
  email: "yuliagusmy@gmail.com",
  phone: "+6285341920479",
  canvaPresentationLink: "https://www.canva.com/design/DAHIbplC0jI/KJ6WYpasPdeFI3VYdEPUyg/view",
  cvLink:
    "https://drive.google.com/file/d/1yt0qtbtePNN2JuZSiOZoPnzeETVl6BSJ/view?usp=sharing",
  profileImage: "/images/profile-black.jpg",
  creatorImage: "/images/profile-black.jpg",
  tagline: "Sebaik-baik manusia adalah yang bermanfaat bagi orang lain dan sekitarnya.",
  mbti: "ENFJ",
  socialBattery: "1000% Social Battery",
  vibe: "Happy Virus",
  instagramHandle: "@yuliagusmyunus",
  instagramFollowers: "3.770+",
  typingTexts: ["Web Developer", "Creative Talent", "Social Media Designer", "Videographer", "Filmmaker", "Content Creator", "Volunteer", "Yogis", "Traveler", "Runner"],
  bio: `Hai, saya Agus, seorang Front-End Web Developer dan Content Creator asal Makassar dengan kepribadian ENFJ (1000% Social Battery) yang berfokus pada antarmuka web fungsional, konten visual berdampak, dan eksplorasi kegiatan positif lokal. Saat ini saya aktif sebagai Crew & Content Creator di Boulder House Makassar, freelance creative talent bersama YOTTA Indonesia, menggerakkan literasi di Diskusi Buku Bareng (DBB), menjelajah kota bersama Jalan Bareng Makassar, serta berkarya di Teater Remaja Makassar.`,
  friendMessage: `Saya selalu bersemangat berkenalan dengan orang baru dan sangat terbuka untuk kolaborasi proyek web, konten video kreatif, aktivitas sosial, hingga diskusi teknologi dan desain.`,
  friendMessage2: `Mari terhubung dan bersama-sama menciptakan karya yang positif dan bermanfaat!`,
};

export const socialLinks = [
  {
    name: "Instagram",
    url: "https://instagram.com/yuliagusmyunus",
    icon: "instagram",
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@miiiieeaayaam",
    icon: "tiktok",
  },
  {
    name: "Threads",
    url: "https://www.threads.net/@yuliagusmyunus",
    icon: "threads",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/yuliagus",
    icon: "linkedin",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/6285341920479",
    icon: "whatsapp",
  },
];

export const education = [
  {
    category: "MBKM & Bootcamp",
    items: [
      {
        title: "Studi Independen - Coding Camp by Dicoding",
        period: "Februari 2025 - Juni 2025",
        description:
          "Program Studi Independen dengan konsentrasi Front End and Back End (Fullstack Developer). Mengembangkan keterampilan dalam pengembangan web secara menyeluruh.",
      },
      {
        title: "Pertukaran Mahasiswa Merdeka - Telkom University",
        period: "Februari 2024 - Juni 2024",
        description:
          "Awardee PMM Batch 4 di Telkom University Bandung. Mengembangkan wawasan akademik lintas budaya, rekayasa perangkat lunak, dan jejaring nasional.",
      },
      {
        title: "Program Pelatihan Teknologi (IDCamp, DBS Foundation, Samsung / Hacktiv8)",
        period: "2024 - 2025",
        description:
          "Mengikuti rangkaian program pelatihan dan beasiswa teknologi untuk memperkuat fundamental pemrograman web, JavaScript, dan pengembangan aplikasi modern.",
      },
    ],
  },
  {
    category: "Pendidikan Formal",
    items: [
      {
        title: "Universitas Handayani Makassar",
        period: "2022 - 2026",
        description: "S1 Teknik Informatika. Mengembangkan keterampilan di bidang pemrograman web, rekayasa sistem, dan jaringan komputer.",
      },
      {
        title: "SMKN 4 Makassar",
        period: "2017 - 2020",
        description: "Teknik Komputer dan Jaringan. Mendalami dasar-dasar infrastruktur jaringan, hardware, dan sistem informasi.",
      },
    ],
  },
  {
    category: "Kreatif & Freelance",
    items: [
      {
        title: "Crew & Content Creator - Boulder House Makassar",
        period: "Sekarang",
        description:
          "Aktif sebagai crew operasional dan content creator di Boulder House (Jl. Pengayoman, Makassar), memproduksi dokumentasi bouldering, aktivitas komunitas, dan konten media sosial.",
      },
      {
        title: "Content Creator & KOL Lokal Makassar (@yuliagusmyunus)",
        period: "2024 - Sekarang",
        description:
          "Mengelola akun kreator Makassar (3.770+ followers, median 10.5K+ views/Reels, 4.79M+ views/30 hari) dengan fokus eksplorasi tempat & hidden gems Makassar, Gowa, Maros, Malino, review kuliner, event coverage, dan kolaborasi brand.",
      },
      {
        title: "Freelance Creative Talent - YOTTA Indonesia",
        period: "2024 - Sekarang",
        description:
          "Talent konten kreatif, pemeran video campaign komersial (Campaign End of Year Vacation Drama, Campaign Yotta x Hydro Coco), promosi pembukaan outlet baru, dan aktivasi media sosial Yotta.",
      },
      {
        title: "Social Media Specialist & Remote Video Editor (UMKM)",
        period: "2026 - Sekarang",
        description:
          "Menyusun content plan bulanan, SOP perekaman video untuk staf toko, editing video pendek IG Reels & TikTok, serta setup dasar Meta Ads untuk UMKM dan brand lokal Makassar.",
      },
    ],
  },
];

export type OrganizationItem = {
  title: string;
  role: string;
  description: string;
  badge: string;
};

export const organizations: OrganizationItem[] = [
  {
    title: "Yayasan Celebes Cleft Center (Makassar)",
    role: "Staf & Narahubung Program Sosial",
    description:
      "Bertindak sebagai staf dan narahubung utama program operasi bibir & langit-langit sumbing gratis bermitra dengan Smile Train Indonesia untuk membantu masyarakat pra-sejahtera di Indonesia Timur.",
    badge: "Social Impact & Volunteer",
  },
  {
    title: "Handayani English Community Circle (HECTIC)",
    role: "Anggota Aktif",
    description:
      "Mengembangkan kemampuan komunikasi bahasa Inggris, public speaking, dan soft skills melalui English Camp serta kegiatan kolaboratif antar mahasiswa.",
    badge: "Language & Soft Skills",
  },
  {
    title: "Google Developer Group on Campus Universitas Hasanuddin (GDGoC Unhas)",
    role: "Anggota Komunitas",
    description:
      "Meningkatkan wawasan dalam ekosistem teknologi modern, workshop pengembangan web, seminar teknologi, serta proyek kolaboratif.",
    badge: "Tech Community",
  },
  {
    title: "Teater Remaja Makassar",
    role: "Anggota & Pelaku Seni Peran",
    description:
      "Aktif dalam seni pertunjukan teater, mengasah olah ekspresi, rasa percaya diri, dan komunikasi panggung interaktif.",
    badge: "Creative & Performing Arts",
  },
  {
    title: "Diskusi Buku Bareng (DBB)",
    role: "Pegiat Komunitas & Graphic Designer",
    description:
      "Menggerakkan perjamuan buku dan literasi publik di Makassar, serta merancang seluruh identitas visual, poster bedah buku, dan publikasi media sosial berkala DBB.",
    badge: "Literasi & Community",
  },
  {
    title: "Jalan Bareng Makassar",
    role: "Kontributor Komunitas & Creative Explorer",
    description:
      "Eksplorasi sudut-sudut kota Makassar, dokumentasi kreatif ruang publik, dan mengampanyekan gaya hidup sehat berjalan kaki bersama komunitas.",
    badge: "Urban Exploration",
  },
  {
    title: "Bumi Berseru Fest by Telkom Indonesia",
    role: "Relawan & Kontributor Konten",
    description:
      "Berpartisipasi dalam aksi lingkungan penanaman 500 bibit mangrove dan beach clean-up bersama 100 relawan di Pantai Kuri Caddi, Maros.",
    badge: "Environmental Action",
  },
  {
    title: "Guru Untuk Bangsaku (@guruuntukbangsaku)",
    role: "Relawan & Kontributor Komunitas",
    description:
      "Berperan aktif dalam kegiatan kolaborasi edukasi dan gerakan sosial kerelawanan bersama komunitas pemuda.",
    badge: "Education & Volunteer",
  },
];

export type SkillGroup = {
  title: string;
  tag: string;
  color: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Core",
    tag: "</>",
    color: "bg-[#88aaee]",
    items: [
      "React.js",
      "Next.js 15",
      "TypeScript",
      "TailwindCSS",
      "JavaScript (ES6+)",
      "HTML5 & CSS3",
    ],
  },
  {
    title: "Visual & Content Creation",
    tag: "VID",
    color: "bg-[#ffdb58]",
    items: [
      "Video Editing (Reels & TikTok)",
      "Social Media Strategy",
      "Content Planning",
      "Canva",
      "Adobe Photoshop",
      "Typography & Layout",
    ],
  },
  {
    title: "Tools & Workflow",
    tag: "DEV",
    color: "bg-[#a3e635]",
    items: [
      "Git & GitHub",
      "VS Code",
      "Figma",
      "Vercel",
      "Meta Ads (Basic Setup)",
    ],
  },
  {
    title: "AI & Automation",
    tag: "AI",
    color: "bg-[#ff90e8]",
    items: [
      "Python Automation",
      "AI Workflow & Scripting",
      "Prompt Engineering",
      "Responsive Layout",
    ],
  },
];

export type CreatorHighlight = {
  title: string;
  brand: string;
  metric: string;
  summary: string;
  url: string;
  category: string;
};

export const creatorHighlights: CreatorHighlight[] = [
  {
    title: "Viral Collab Reel (Jam 4 Subuh)",
    brand: "Collab @antohud_",
    metric: "3.3M+ Views / 197K+ Likes",
    summary:
      "Konten organik kolaborasi yang viral menembus 3,3 juta penayangan, 197K+ likes, 3,6K+ komentar, dan 8,4K+ shares.",
    url: "https://www.instagram.com/reel/Df0fTz-zcCy/",
    category: "Viral Outlier",
  },
  {
    title: "Pantai Underrated Makassar & Kaku Food",
    brand: "Kaku Food Cendrawasih",
    metric: "150K+ IG / 141.5K TikTok",
    summary:
      "Review tempat wisata pantai lokal yang sepi dipadukan rekomendasi jajanan lokal Makassar.",
    url: "https://www.instagram.com/reel/DfKQe8vpLtb/",
    category: "Review Lokal",
  },
  {
    title: "Eksplorasi Wisata & Staycation Malino",
    brand: "Ramai Villa, Cottage & Homestay",
    metric: "203K+ TikTok / 21.4K+ IG",
    summary:
      "Konten review destinasi menginap dan hidden gems wisata Malino yang tembus 203K+ views di TikTok dan 21.4K+ di Instagram.",
    url: "https://www.tiktok.com/@ramaivilla_malino/video/7708349969945627922",
    category: "Travel & Stay",
  },
  {
    title: "Makassar City Light Tour Naik Odong-Odong",
    brand: "Eksplorasi Kota Makassar",
    metric: "46.8K+ IG / 130.6K TikTok",
    summary:
      "Vlog hiburan malam akhir pekan yang memancing interaksi tinggi warga lokal Makassar.",
    url: "https://www.instagram.com/reel/Dd2o0nshNhS/",
    category: "City Exploration",
  },
  {
    title: "Konten Kreatif & Talent YOTTA Indonesia",
    brand: "YOTTA Indonesia",
    metric: "Brand Collab Populer",
    summary:
      "Konten kolaborasi kreatif bersama YOTTA Indonesia dengan interaksi tinggi di Instagram.",
    url: "https://www.instagram.com/p/DSbwRRMiQ9s/",
    category: "Brand Talent",
  },
  {
    title: "Intimate Creator Gathering MaRIConnected",
    brand: "Mal Ratu Indah Makassar",
    metric: "Event Collab",
    summary:
      "Undangan resmi dan liputan kolaborasi kreator Makassar bersama Mal Ratu Indah.",
    url: "https://www.instagram.com/reel/DfQmmrgNKXh/",
    category: "Event Coverage",
  },
  {
    title: "KOL Visit: Take Massaji Pijat Bambu 90 Menit",
    brand: "Nakamura Seitai Therapy MTB",
    metric: "17.4K+ IG Views (KOL Visit 2026)",
    summary:
      "Produksi Reels review lengkap (konsep, voiceover, editing cepat) treatment pijat bambu VIP Room di Nakamura Metro Tanjung Bunga.",
    url: "https://www.instagram.com/reel/DgSna4pJ_cc/",
    category: "Brand KOL",
  },
  {
    title: "Live Music & Malam Mingguan Makassar",
    brand: "Kopi Singga",
    metric: "F&B Local Collab",
    summary:
      "Liputan suasana live music dan pengalaman nongkrong malam minggu di Kopi Singga Makassar.",
    url: "https://www.instagram.com/reel/Dfhd_8nJ4y1/",
    category: "F&B & Lifestyle",
  },
];

export type PortfolioProject = {
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  link: string;
  github?: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Jalan Bareng Makassar",
    description:
      "Platform web komunitas eksplorasi jalan kaki dan aktivasi literasi di Makassar. Menyediakan katalog rute penjelajahan, aktivasi ruang kreatif, dan integrasi kegiatan kolaboratif warga.",
    image: "/images/portfolio/website/jalan-bareng.webp",
    category: "website",
    tags: ["Nuxt.js", "Vue 3", "Pinia", "TailwindCSS", "Laravel"],
    link: "https://github.com/yuliagusmy/jalanbareng",
    github: "https://github.com/yuliagusmy/jalanbareng",
  },
  {
    title: "Brinarent: Platform Sewa Buku",
    description:
      "Platform sirkulasi peminjaman buku fisik modern dan aman dengan verifikasi identitas pengguna terintegrasi tanpa perlu menyetor uang deposit jaminan.",
    image: "/images/portfolio/website/brina-rent.webp",
    category: "website",
    tags: ["Next.js 15", "React 19", "Supabase", "TailwindCSS", "shadcn/ui"],
    link: "https://github.com/yuliagusmy/",
    github: "https://github.com/yuliagusmy/",
  },
  {
    title: "Portal Kelurahan Mamajang Luar",
    description:
      "Sistem informasi pelayanan digital publik Kelurahan Mamajang Luar Kota Makassar. Menyediakan pengurusan surat online bebas pungli, pelacakan tiket aduan warga, berita terkini, dan etalase UMKM.",
    image: "/images/portfolio/website/kelurahan-mamajang-luar.webp",
    category: "website",
    tags: ["React", "TypeScript", "Vite", "Supabase", "TailwindCSS"],
    link: "https://github.com/yuliagus123456789/web-kelurahan-mamajang-luar",
    github: "https://github.com/yuliagus123456789/web-kelurahan-mamajang-luar",
  },
  {
    title: "Who Are You by Music",
    description:
      "Aplikasi web analitik profil kepribadian musik berbasis AI. Mengintegrasikan Spotify Web API untuk menganalisis kebiasaan mendengarkan lagu dan Google Gemini API untuk menghasilkan deskripsi karakter pengguna.",
    image: "/images/portfolio/website/whoareyoubymusic-icon.webp",
    category: "website",
    tags: ["React", "Gemini AI", "Spotify API", "Supabase", "TailwindCSS"],
    link: "https://github.com/yuliagusmy/whoareyoubymusic",
    github: "https://github.com/yuliagusmy/whoareyoubymusic",
  },
  {
    title: "TomaTech",
    description:
      "Platform deteksi penyakit daun tomat berbasis AI untuk membantu petani Indonesia. Deteksi penyakit otomatis dengan upload foto, rekomendasi penanganan, statistik, forum diskusi, dan chatbot AI.",
    image: "/images/portfolio/website/toma-techs.webp",
    category: "website",
    tags: ["AI/ML", "Python", "TailwindCSS", "JavaScript"],
    link: "https://toma-techs.vercel.app/",
  },
  {
    title: "Pemeriksaan Kelelahan Karyawan",
    description:
      "Website analisis tingkat kelelahan karyawan dengan fitur rekomendasi tindakan. Dibangun menggunakan HTML5, TailwindCSS, dan JavaScript.",
    image: "/images/portfolio/website/Screenshot (374).webp",
    category: "website",
    tags: ["HTML5", "TailwindCSS", "JavaScript"],
    link: "https://vgshf.github.io/pemeriksaan-kelelahan-karyawan/",
  },
  {
    title: "Website Portofolio Tailwind",
    description:
      "Website portofolio pribadi dengan desain modern dan responsif. Menampilkan proyek-proyek unggulan dan informasi kontak.",
    image: "/images/portfolio/website/Screenshot (379).webp",
    category: "website",
    tags: ["HTML5", "TailwindCSS", "JavaScript"],
    link: "https://yuliagusmy.github.io/portofolio-tailwindcss/",
    github: "https://github.com/yuliagusmy/portofolio-tailwindcss",
  },
  {
    title: "Simple POS System",
    description:
      "Sistem kasir dan Point of Sales modern dengan arsitektur end-to-end type-safe tRPC, autentikasi Clerk, basis data Supabase PostgreSQL via Prisma ORM, dan dynamic QR code.",
    image: "/images/portfolio/website/Screenshot (380).webp",
    category: "website",
    tags: ["Next.js", "tRPC", "Prisma", "Supabase", "Clerk", "Zustand"],
    link: "https://github.com/yuliagusmy/simple-pos-trpc",
    github: "https://github.com/yuliagusmy/simple-pos-trpc",
  },
  {
    title: "Pomodoro Focus Timer",
    description:
      "Aplikasi web pengatur ritme produktivitas berbasis teknik Pomodoro dengan animasi responsif, mode offline, dan tracking interval fokus kerja.",
    image: "/images/portfolio/website/Screenshot (381).webp",
    category: "website",
    tags: ["React", "Framer Motion", "Styled Components", "PWA"],
    link: "https://github.com/yuliagusmy/pomodoro-timer",
    github: "https://github.com/yuliagusmy/pomodoro-timer",
  },
  {
    title: "HECTIC - English Camp",
    description:
      "Desain feed Instagram untuk acara English Camp HECTIC. Menggunakan elemen visual menarik dengan kombinasi warna cerah dan tipografi modern.",
    image: "/images/portfolio/social-media-design/english camp (6).webp",
    category: "design",
    tags: ["Canva", "Photoshop", "Illustrator"],
    link: "https://www.instagram.com/hectic_uhm/?hl=en",
  },
  {
    title: "PMM 4 Telkom University",
    description:
      "Feed Instagram untuk Pertukaran Mahasiswa Merdeka Batch 4. Desain menggunakan latar merah dengan elemen budaya Indonesia.",
    image: "/images/portfolio/social-media-design/TELKOM UNIVERSITY FIXX.webp",
    category: "design",
    tags: ["Canva", "Photoshop", "Illustrator"],
    link: "https://www.instagram.com/pmm4_telkomuniversity/?hl=en",
  },
  {
    title: "Publikasi Diskusi Buku Bareng (DBB)",
    description:
      "Seri desain feed Instagram dan materi visual literasi publik Diskusi Buku Bareng di Makassar, berkolaborasi dengan Alliance Française dan Makassar Creative Hub.",
    image: "/images/portfolio/social-media-design/dbb-mie-ayam.webp",
    category: "design",
    tags: ["Canva", "Social Media", "Literasi"],
    link: "https://www.instagram.com/diskusibukubareng/",
  },
  {
    title: "Campaign Yotta - End of Year Vacation Drama",
    description:
      "Konten video drama komedi liburan akhir tahun sebagai freelance talent bersama YOTTA. Berperan dalam produksi konten kreatif dan penyampaian pesan brand secara interaktif.",
    image: "/images/portfolio/creative-worker/yotta-barbar.webp",
    category: "creative",
    tags: ["Creative Talent", "Video Campaign", "YOTTA", "Acting"],
    link: "https://www.youtube.com/watch?v=sumoFFGhZRU",
  },
  {
    title: "Campaign Yotta x Hydro Coco & Outlet Launch",
    description:
      "Kampanye video komersial kolaborasi YOTTA x Hydro Coco serta peresmian outlet baru Yotta Express Villa Mutiara Makassar sebagai talent utama.",
    image: "/images/portfolio/creative-worker/yotta-outlet.webp",
    category: "creative",
    tags: ["Brand Collaboration", "YOTTA", "Hydro Coco", "Commercial"],
    link: "https://www.youtube.com/watch?v=-KTCfPPkRWw",
  },
];

export type SocialMediaFeed = {
  title: string;
  event: string;
  date: string;
  image: string;
  link: string;
};

export const socialMediaFeeds: SocialMediaFeed[] = [
  {
    title: "Bedah Buku: Seporsi Mie Ayam Sebelum Mati",
    event: "Diskusi Buku Bareng x Alliance Française",
    date: "15 Februari 2026",
    image: "/images/portfolio/social-media-design/dbb-mie-ayam.webp",
    link: "https://www.instagram.com/diskusibukubareng/",
  },
  {
    title: "Di Balik Pergerakan Literasi Edisi 1",
    event: "Jalan Bareng x DBB x Makassar Creative Hub",
    date: "Panggung Diskusi",
    image: "/images/portfolio/social-media-design/dbb-pergerakan-literasi.webp",
    link: "https://www.instagram.com/diskusibukubareng/",
  },
  {
    title: "Jadwal Program Rutin Komunitas DBB",
    event: "Lapak Baca Taman Macan & MIWF Benteng Rotterdam",
    date: "Agenda Bulanan",
    image: "/images/portfolio/social-media-design/dbb-jadwal-program.webp",
    link: "https://www.instagram.com/diskusibukubareng/",
  },
  {
    title: "Perjamuan Buku & Lapak Buku Taman Macan",
    event: "Diskusi Buku Bareng x Jalan Bareng",
    date: "Minggu 12 April",
    image: "/images/portfolio/social-media-design/dbb-perjamuan-buku.webp",
    link: "https://www.instagram.com/diskusibukubareng/",
  },
  {
    title: "Perayaan Buku di Makassar Creative Hub",
    event: "Pantai Losari Kota Makassar",
    date: "22 Februari 2026",
    image: "/images/portfolio/social-media-design/dbb-perayaan-buku.webp",
    link: "https://www.instagram.com/diskusibukubareng/",
  },
  {
    title: "Perjamuan Buku Special Chapter Cap Go Meh",
    event: "Rumah Abu Marga Thoeng Makassar",
    date: "1 Maret",
    image: "/images/portfolio/social-media-design/dbb-cap-go-meh.webp",
    link: "https://www.instagram.com/diskusibukubareng/",
  },
];

export const typographyImages = [
  "/images/portfolio/typography/typography1.webp",
  "/images/portfolio/typography/typography2.webp",
  "/images/portfolio/typography/typography3.webp",
  "/images/portfolio/typography/typography4.webp",
  "/images/portfolio/typography/typography5.webp",
  "/images/portfolio/typography/typography6.webp",
  "/images/portfolio/typography/typography7.webp",
  "/images/portfolio/typography/typography8.webp",
  "/images/portfolio/typography/typography9.webp",
  "/images/portfolio/typography/typography10.webp",
  "/images/portfolio/typography/typography11.webp",
  "/images/portfolio/typography/typography12.webp",
  "/images/portfolio/typography/typography13.webp",
  "/images/portfolio/typography/typography14.webp",
  "/images/portfolio/typography/typography15.webp",
  "/images/portfolio/typography/typography16.webp",
  "/images/portfolio/typography/typography17.webp",
  "/images/portfolio/typography/typography18.webp",
  "/images/portfolio/typography/typography19.webp",
  "/images/portfolio/typography/typography20.webp",
];

export const clients = [
  { name: "Google", logo: "/images/clients/googlesvg.svg" },
  { name: "LinkedIn", logo: "/images/clients/linkedin.svg" },
  { name: "Pinterest", logo: "/images/clients/pinterest.svg" },
  { name: "YouTube", logo: "/images/clients/youtube.svg" },
];


export type CertificateItem = {
  title: string;
  issuer: string;
  level: string;
  date: string;
  expiry: string;
  credentialId?: string;
  image: string;
  link: string;
  platform: "dicoding" | "coursera" | "canva" | "opswat" | "myskill" | "linkedin";
  category: "frontend" | "backend" | "cloud" | "data" | "design" | "other";
};

export const certificates: CertificateItem[] = [
  {
    title: "Belajar Fundamental Front-End Web Development",
    issuer: "Dicoding Indonesia",
    level: "Menengah",
    date: "28 Mei 2025",
    expiry: "28 Mei 2028",
    credentialId: "6RPNRQWK9X2M",
    image: "/images/certificates/certificate1.webp",
    link: "https://www.dicoding.com/certificates/6RPNRQWK9X2M",
    platform: "dicoding",
    category: "frontend",
  },
  {
    title: "Belajar Back-End Pemula dengan JavaScript",
    issuer: "Dicoding Indonesia",
    level: "Pemula",
    date: "26 Mei 2025",
    expiry: "26 Mei 2028",
    credentialId: "KEXL7O04WXG2",
    image: "/images/certificates/certificate2.webp",
    link: "https://www.dicoding.com/certificates/KEXL7O04WXG2",
    platform: "dicoding",
    category: "backend",
  },
  {
    title: "Belajar Membuat Front-End Web untuk Pemula",
    issuer: "Dicoding Indonesia",
    level: "Pemula",
    date: "Mei 2025",
    expiry: "Mei 2028",
    credentialId: "L4PQENGM2PO1",
    image: "/images/certificates/certificate3.svg",
    link: "https://www.dicoding.com/certificates/L4PQENGM2PO1",
    platform: "dicoding",
    category: "frontend",
  },
  {
    title: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding Indonesia",
    level: "Dasar",
    date: "Mei 2025",
    expiry: "Mei 2028",
    credentialId: "JMZVE69M3PN9",
    image: "/images/certificates/certificate4.svg",
    link: "https://www.dicoding.com/certificates/JMZVE69M3PN9",
    platform: "dicoding",
    category: "frontend",
  },
  {
    title: "Belajar Penggunaan Generative AI",
    issuer: "Dicoding Indonesia",
    level: "Dasar",
    date: "Juni 2025",
    expiry: "Juni 2028",
    credentialId: "N9ZO9WNVRXG5",
    image: "/images/certificates/certificate5.svg",
    link: "https://www.dicoding.com/certificates/N9ZO9WNVRXG5",
    platform: "dicoding",
    category: "other",
  },
  {
    title: "Financial Literacy 101",
    issuer: "Dicoding Indonesia",
    level: "Dasar",
    date: "Mei 2025",
    expiry: "Mei 2028",
    credentialId: "72ZD5182LZYW",
    image: "/images/certificates/certificate6.svg",
    link: "https://www.dicoding.com/certificates/72ZD5182LZYW",
    platform: "dicoding",
    category: "other",
  },
  {
    title: "Create and Design Digital Products using Canva",
    issuer: "Coursera Project Network",
    level: "Proyek Terpandu",
    date: "Juni 2025",
    expiry: "Tanpa Kedaluwarsa",
    credentialId: "GLYHH8JWIWY3",
    image: "/images/certificates/certificate7.svg",
    link: "https://www.coursera.org/account/accomplishments/verify/GLYHH8JWIWY3",
    platform: "coursera",
    category: "design",
  },
  {
    title: "Introduction to Prompt Engineering for Generative AI",
    issuer: "LinkedIn Learning",
    level: "Profesional",
    date: "Juni 2025",
    expiry: "Tanpa Kedaluwarsa",
    credentialId: "07b6141c5a9b",
    image: "/images/certificates/certificate8.svg",
    link: "https://www.linkedin.com/learning/certificates/07b6141c5a9b29c6657465964b72e2ed4aa2ffe0d96089bbc975441c88662dbe/",
    platform: "linkedin",
    category: "other",
  },
  {
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT Academy",
    level: "Keamanan Siber",
    date: "Juni 2025",
    expiry: "Juni 2026",
    credentialId: "WR2kdbZgIQ",
    image: "/images/certificates/certificate9.svg",
    link: "https://learn.opswatacademy.com/certificate/WR2kdbZgIQ",
    platform: "opswat",
    category: "other",
  },
  {
    title: "Short Class - Index Match, Vlookup and Hlookup in Ms. Excel",
    issuer: "MySkill",
    level: "Spreadsheet Data",
    date: "April 2025",
    expiry: "Tanpa Kedaluwarsa",
    credentialId: "248185/EXL/LM/04/2025",
    image: "/images/certificates/certificate10.svg",
    link: "https://myskill.id/",
    platform: "myskill",
    category: "data",
  },
];

export const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang", href: "/about" },
  { name: "Portofolio", href: "/portfolio" },
  { name: "Sertifikat", href: "/certificates" },
  { name: "Rate Card", href: "/rate-card" },
  { name: "Kontak", href: "/contact" },
];

export type RateCardMetric = {
  value: string;
  label: string;
  note?: string;
};

export type RateCardService = {
  id: string;
  name: string;
  detail: string;
  price: number;
  normalPrice?: number;
  category: "single" | "bundle";
  badge?: string;
  features?: string[];
  includesPinReels?: boolean;
};

export type RateCardAddon = {
  id: string;
  name: string;
  type: "fixed" | "percent";
  amount?: number;
  percent?: number;
  displayPrice: string;
  note: string;
};

export type RateCardManagementPackage = {
  id: string;
  name: string;
  priceRange: string;
  badge?: string;
  summary: string;
  deliverables: string[];
};

export const rateCardData = {
  year: "2026",
  creatorName: "Yuliagus M. Yunus",
  creatorRole: "Content Creator & Web Developer",
  location: "Makassar, Indonesia",
  handle: "@yuliagusmyunus",
  instagramUrl: "https://instagram.com/yuliagusmyunus",
  tiktokHandle: "@miiiieeaayaam",
  tiktokUrl: "https://www.tiktok.com/@miiiieeaayaam",
  tiktokProof: "203K, 141.5K & 130.6K FYP Views (16.9K Likes)",
  whatsappNumber: "6285341920479",
  pdfUrl: "/rate-card-yuliagus-2026.pdf",
  pdfFileName: "Rate-Card-Yuliagus-2026.pdf",
  stableViewsRange: "7.100 - 23.400 views",
  threadsFollowers: "790+",
  about:
    "Kreator lokal Makassar dengan energi 1000% Social Battery yang fokus pada eksplorasi tempat & hidden gems (Makassar, Gowa, Maros, Malino), lifestyle, olahraga outdoor, komunitas, dan teknologi.",
  audienceStrength:
    "Audiens dominan anak muda & warga Makassar-Sulsel yang aktif mencari rekomendasi tempat, kuliner, wisata, dan aktivitas positif.",
  metrics: [
    { value: "3.770+", label: "Followers Lokal Makassar", note: "ER Median 5.3%" },
    { value: "10.5K+", label: "Median Views / Reels", note: "~280% Rasio Views" },
    { value: "4.79M+", label: "Views IG 30 Hari", note: "3.03M+ Akun Terjangkau" },
    { value: "3.3M+", label: "Top Viral Reels Views", note: "197K+ Likes & 1.2M+ Viral Ke-2" },
  ] as RateCardMetric[],
  pastCollaborations: [
    "Nakamura Seitai Therapy",
    "Kaku Food",
    "Ramai Villa & Cottage Malino",
    "Yotta Indonesia",
    "Kopi Singga",
    "Mal Ratu Indah (MaRIConnected)",
    "Bumi Berseru Fest (Telkom)",
  ],
  singleServices: [
    {
      id: "ig-story",
      name: "IG Story",
      detail: "3 Frame + Tag & Link",
      price: 75000,
      category: "single",
    },
    {
      id: "ig-feed",
      name: "IG Feed / Carousel",
      detail: "5-6 Slide + Copywriting",
      price: 150000,
      category: "single",
    },
    {
      id: "ig-reels",
      name: "IG Reels",
      detail: "30-90 dtk + Free Mirroring TikTok",
      price: 300000,
      category: "single",
    },
    {
      id: "ig-reels-collab",
      name: "IG Reels Collab",
      detail: "Kolaborasi akun + Free Mirroring TikTok",
      price: 350000,
      category: "single",
    },
    {
      id: "ugc-video",
      name: "UGC Video Only",
      detail: "File bersih untuk brand, tanpa upload",
      price: 200000,
      category: "single",
    },
  ] as RateCardService[],
  bundles: [
    {
      id: "paket-hemat",
      name: "Paket Hemat",
      detail: "1 IG Reels Collab + 3 IG Story Link",
      price: 400000,
      normalPrice: 425000,
      category: "bundle",
      features: [
        "1 IG Reels (Collab)",
        "3 IG Story Link",
        "Free Mirroring TikTok",
      ],
    },
    {
      id: "paket-lengkap",
      name: "Paket Lengkap",
      detail: "1 IG Reels Collab + 3 IG Story + Pin 30 Hari",
      price: 475000,
      normalPrice: 525000,
      category: "bundle",
      badge: "BEST SELLER",
      includesPinReels: true,
      features: [
        "1 IG Reels (Collab)",
        "3 IG Story",
        "Pin Reels 30 Hari",
        "Free Mirroring TikTok",
      ],
    },
    {
      id: "paket-campaign",
      name: "Paket Campaign",
      detail: "2 IG Reels Collab + 6 IG Story",
      price: 750000,
      normalPrice: 850000,
      category: "bundle",
      features: [
        "2 IG Reels (Collab)",
        "6 IG Story",
        "Free Mirroring TikTok",
      ],
    },
  ] as RateCardService[],
  addons: [
    {
      id: "pin-reels",
      name: "Pin Reels 30 Hari",
      type: "fixed",
      amount: 100000,
      displayPrice: "+Rp100.000",
      note: "Video disematkan di bagian atas profil Instagram selama 30 hari.",
    },
    {
      id: "ads-usage",
      name: "Ads Usage Rights 30 Hari",
      type: "percent",
      percent: 50,
      displayPrice: "+50%",
      note: "Hak penggunaan konten untuk iklan berbayar selama 30 hari (dihitung dari tarif layanan/paket).",
    },
    {
      id: "eksklusivitas",
      name: "Eksklusivitas 30 Hari",
      type: "percent",
      percent: 30,
      displayPrice: "+30%",
      note: "Tidak menerima kerja sama dari brand kompetitor langsung selama 30 hari.",
    },
  ] as RateCardAddon[],
  terms: [
    "Maks. 2x revisi minor (di luar reshoot atau ubah konsep).",
    "DP 50% sebelum produksi, pelunasan maksimal H+1 setelah tayang.",
    "Estimasi pengerjaan 3-5 hari kerja.",
    "Visit luar Kota Makassar (Malino / Maros jauh): menyesuaikan akomodasi & transport.",
  ],
  managementPackages: [
    {
      id: "smm-part-time",
      name: "Part-Time Bulanan",
      priceRange: "Rp1.000.000 - Rp1.750.000 / bulan",
      badge: "REKOMENDASI",
      summary:
        "Pendampingan konten rutin untuk UMKM Makassar: dari ideasi, shooting terjadwal, hingga setup Meta Ads dasar.",
      deliverables: [
        "Content plan bulanan & ideasi hook",
        "8-12 video IG Reels + Mirroring TikTok (edit & copywriting)",
        "2-4x visit lokasi per bulan untuk take video",
        "Pelatihan SOP rekam video singkat untuk staf toko",
        "Setup dasar & pemantauan Meta Ads",
      ],
    },
    {
      id: "smm-base-bonus",
      name: "Base + Bonus Performa",
      priceRange: "Rp800.000 - Rp1.200.000 / bulan + Bonus",
      summary:
        "Skema biaya tetap awal yang lebih ringan dengan insentif berbasis target penjualan atau performa ROAS.",
      deliverables: [
        "8-10 video IG Reels + Mirroring TikTok per bulan",
        "2x visit lokasi per bulan untuk stok footage utama",
        "Content plan & copywriting caption terjadwal",
        "Skema bonus sesuai kesepakatan target penjualan",
      ],
    },
    {
      id: "smm-trial",
      name: "Trial / Per Item",
      priceRange: "Visit Rp150K - Rp250K | Edit Rp50K - Rp75K/video",
      summary:
        "Opsi uji coba alur kerja selama 1-2 minggu sebelum masuk kontrak bulanan, atau jasa editing video jarak jauh.",
      deliverables: [
        "Visit & take video di lokasi (Rp150K - Rp250K / kedatangan)",
        "Remote video editing dari rekaman staf (Rp50K - Rp75K / video)",
        "Output siap tayang untuk Instagram Reels & TikTok",
      ],
    },
  ] as RateCardManagementPackage[],
};
