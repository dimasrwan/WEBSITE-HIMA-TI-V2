export interface DivisionInfo {
  id: string;
  number: string;
  name: string;
  shortName: string;
  chair: string;
  viceChair: string;
  memberCount: number;
  focus: string;
  description: string;
}

export const DIVISIONS: DivisionInfo[] = [
  {
    id: "hubungan-masyarakat-dan-kerjasama",
    number: "01",
    name: "Hubungan Masyarakat dan Kerjasama",
    shortName: "Humas & Kerjasama",
    chair: "Muhammad Abrar",
    viceChair: "Maulana Akbar",
    memberCount: 13,
    focus: "Komunikasi Publik & Jejaring Eksternal",
    description:
      "Membangun jembatan komunikasi dan kolaborasi strategis antara HIMA-TI dengan organisasi kemahasiswaan di dalam maupun luar kampus.",
  },
  {
    id: "minat-dan-bakat-teknologi",
    number: "02",
    name: "Minat dan Bakat Teknologi",
    shortName: "Minat & Bakat TI",
    chair: "Dandi Sultana Putra Ali",
    viceChair: "Ferta Junindi",
    memberCount: 14,
    focus: "Eksplorasi & Pengembangan Potensi Teknologi",
    description:
      "Mewadahi serta mengakselerasi minat, bakat, dan kreativitas mahasiswa Teknologi Informasi dalam pengembangan hardskill teknologi.",
  },
  {
    id: "multimedia",
    number: "03",
    name: "Multimedia",
    shortName: "Multimedia",
    chair: "Muhammad Naufal Tiftazani",
    viceChair: "Muhammad Alif Al Furkani",
    memberCount: 10,
    focus: "Identitas Visual, Dokumentasi & Media Kreatif",
    description:
      "Mengelola arah visual, produksi konten kreatif, dan dokumentasi resmi seluruh aktivitas HIMA-TI FST UIN Ar-Raniry.",
  },
  {
    id: "pengembangan-sumber-daya-mahasiswa",
    number: "04",
    name: "Pengembangan Sumber Daya Mahasiswa",
    shortName: "PSDM",
    chair: "Aldori Mifta",
    viceChair: "Syahri Ramadhan",
    memberCount: 18,
    focus: "Kaderisasi, Kepemimpinan & Softskill",
    description:
      "Membina kualitas kader, menumbuhkan solidaritas kekeluargaan, serta menguatkan kapasitas softskill mahasiswa Teknologi Informasi.",
  },
  {
    id: "kewirausahaan",
    number: "05",
    name: "Kewirausahaan",
    shortName: "Kewirausahaan",
    chair: "Syadid Multazam",
    viceChair: "M. Dhiyaulhaq Al Faiz",
    memberCount: 15,
    focus: "Kemandirian Ekonomi & Inovasi Usaha",
    description:
      "Mengembangkan inisiatif kewirausahaan yang halal, mandiri, dan kreatif guna mendukung kemandirian organisasi dan jiwa wirausaha mahasiswa.",
  },
  {
    id: "akademik-dan-keilmuan",
    number: "06",
    name: "Akademik dan Keilmuan",
    shortName: "Akademik & Keilmuan",
    chair: "Fadzlun Ulfa Hafifah",
    viceChair: "Firly Lizarny",
    memberCount: 12,
    focus: "Kajian Teknologi & Riset Keilmuan",
    description:
      "Mendorong budaya intelektual melalui kajian berbasis teknologi dan riset yang berorientasi pada perkembangan teknologi informasi.",
  },
];
