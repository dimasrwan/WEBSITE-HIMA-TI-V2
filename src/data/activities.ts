export interface ActivityItem {
  slug: string;
  title: string;
  category: string;
  scheduleLabel: string;
  sourceRef: string;
  summary: string;
  details: string;
  status: "Agenda Resmi ART" | "Arsip Dokumentasi";
  featured?: boolean;
  aspect: "wide" | "portrait" | "square";
}

export const ACTIVITIES: ActivityItem[] = [
  {
    slug: "organization-and-academic-training",
    title: "Organization and Academic Training (OAT)",
    category: "Kaderisasi & Akademik",
    scheduleLabel: "Agenda Wajib Periode",
    sourceRef: "ART Pasal 2 & Pasal 14",
    summary:
      "Program pembekalan organisasi dan akademik yang menjadi fondasi wajib bagi pengurus serta kader muda HIMA-TI FST UIN Ar-Raniry.",
    details:
      "Berdasarkan Anggaran Rumah Tangga HIMA-TI FST UINAR Pasal 2 dan Pasal 14, Organization and Academic Training (OAT) merupakan agenda kaderisasi fundamental untuk membentuk kesiapan berorganisasi dan penguatan kapasitas akademik mahasiswa Teknologi Informasi. Dokumentasi foto periode 2026/2027 akan ditampilkan segera setelah pelaksanaan.",
    status: "Agenda Resmi ART",
    featured: true,
    aspect: "wide",
  },
  {
    slug: "copypaste-kbm-ti",
    title: "Communication Happily Pejuang Sarjana TI (CopyPaste)",
    category: "Kebersamaan & Kaderisasi",
    scheduleLabel: "Agenda Wajib Periode",
    sourceRef: "ART Pasal 2 & Pasal 14",
    summary:
      "Ruang mempererat kekeluargaan, komunikasi, dan solidaritas antar mahasiswa Program Studi Teknologi Informasi.",
    details:
      "Tercantum resmi dalam ART HIMA-TI FST UINAR Pasal 2, CopyPaste hadir sebagai wadah menumbuhkan rasa kekeluargaan dan kebersamaan di seluruh Keluarga Besar Mahasiswa (KBM) Teknologi Informasi. Slot dokumentasi visual telah disiapkan untuk foto kegiatan resmi periode berjalan.",
    status: "Agenda Resmi ART",
    aspect: "portrait",
  },
  {
    slug: "rapat-kerja-2026-2027",
    title: "Rapat Kerja (RAKER) Pengurus 2026/2027",
    category: "Perencanaan Strategis",
    scheduleLabel: "Awal Periode 2026/2027",
    sourceRef: "ART Pasal 9",
    summary:
      "Forum perumusan dan penyelarasan program kerja seluruh divisi HIMA-TI untuk satu periode kepengurusan.",
    details:
      "Sesuai ART Pasal 9 ayat 3, Rapat Kerja (RAKER) dihadiri oleh seluruh pengurus HIMA-TI Prodi Teknologi Informasi FST UIN Ar-Raniry untuk membahas dan menetapkan arah program kerja selama satu periode kepengurusan.",
    status: "Agenda Resmi ART",
    aspect: "square",
  },
  {
    slug: "musyawarah-besar-mubes",
    title: "Musyawarah Besar (MUBES) HIMA-TI",
    category: "Forum Tertinggi",
    scheduleLabel: "Tahunan",
    sourceRef: "AD Pasal 10 & ART Pasal 7–8",
    summary:
      "Pemegang kekuasaan tertinggi organisasi untuk menetapkan AD/ART, rekomendasi, dan pengesahan LPJ pengurus.",
    details:
      "Musyawarah Besar (MUBES) diadakan satu kali dalam satu tahun sebagai musyawarah seluruh anggota HIMA-TI Prodi Teknologi Informasi FST UIN Ar-Raniry untuk menetapkan pedoman organisasi serta mengesahkan Laporan Pertanggungjawaban (LPJ) pengurus.",
    status: "Agenda Resmi ART",
    aspect: "square",
  },
];

export interface MomentSlot {
  id: string;
  code: string;
  title: string;
  caption: string;
  category: string;
}

export const MOMENT_SLOTS: MomentSlot[] = [
  {
    id: "moment-01",
    code: "ARC—01",
    title: "Pelantikan Bersama ORMAWA FST",
    caption: "Slot dokumentasi resmi pelantikan kepengurusan periode 2026/2027.",
    category: "Kepengurusan",
  },
  {
    id: "moment-02",
    code: "ARC—02",
    title: "Organization & Academic Training (OAT)",
    caption: "Slot dokumentasi kaderisasi dan penguatan akademik mahasiswa TI.",
    category: "Kaderisasi",
  },
  {
    id: "moment-03",
    code: "ARC—03",
    title: "CopyPaste — Keluarga Besar TI",
    caption: "Slot dokumentasi kebersamaan dan solidaritas KBM Teknologi Informasi.",
    category: "Solidaritas",
  },
  {
    id: "moment-04",
    code: "ARC—04",
    title: "Kajian & Riset Teknologi Informasi",
    caption: "Slot dokumentasi forum kajian teknologi dan riset mahasiswa.",
    category: "Keilmuan",
  },
  {
    id: "moment-05",
    code: "ARC—05",
    title: "Kolaborasi Antar Organisasi",
    caption: "Slot dokumentasi jejaring dan sinergi lintas organisasi kampus.",
    category: "Kerjasama",
  },
];
