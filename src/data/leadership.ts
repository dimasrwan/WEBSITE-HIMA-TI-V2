export interface Member {
  name: string;
  role: string;
  divisionId: string;
  divisionName: string;
  tier: "dph" | "lead" | "member";
}

export const DPH_MEMBERS: Member[] = [
  {
    name: "Muhammad Asyraf",
    role: "Ketua Umum",
    divisionId: "dph",
    divisionName: "Dewan Pengurus Harian",
    tier: "dph",
  },
  {
    name: "Rijalul Fahmi",
    role: "Wakil Ketua Umum",
    divisionId: "dph",
    divisionName: "Dewan Pengurus Harian",
    tier: "dph",
  },
  {
    name: "Muhammadon",
    role: "Sekretaris Umum",
    divisionId: "dph",
    divisionName: "Dewan Pengurus Harian",
    tier: "dph",
  },
  {
    name: "Dimas Irawan",
    role: "Bendahara Umum",
    divisionId: "dph",
    divisionName: "Dewan Pengurus Harian",
    tier: "dph",
  },
];

export const DIVISION_ROSTERS: Record<string, Member[]> = {
  "hubungan-masyarakat-dan-kerjasama": [
    { name: "Muhammad Abrar", role: "Ketua Divisi", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "lead" },
    { name: "Maulana Akbar", role: "Wakil Ketua Divisi", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "lead" },
    { name: "Fitriya Ramadhani", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Cut Nurul Musliah", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Cut Siti Mayasha", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Restu Anju Hidayat", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Nazmi Al Husaini", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Maulana Raju", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "T. Sultansyah Rumi", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "M. Fatih Al Afkar", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Alsya Arisca Putri", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Nazwa Salsa Billa", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
    { name: "Muzammil", role: "Anggota", divisionId: "hubungan-masyarakat-dan-kerjasama", divisionName: "Hubungan Masyarakat dan Kerjasama", tier: "member" },
  ],
  "minat-dan-bakat-teknologi": [
    { name: "Dandi Sultana Putra Ali", role: "Ketua Divisi", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "lead" },
    { name: "Ferta Junindi", role: "Wakil Ketua Divisi", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "lead" },
    { name: "Achmad Faris Faqih", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Ikhlassul Amal", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "M. Hafizh Rizki", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Muhammad Razi", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Reval Maulidan", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "M. Nafis Sauqy", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Ahmad Farhan", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Muhammad Fauzi", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Azhabul Firdaus", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Masrul Hadi", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Muhammad Rizqi Ziaulia", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
    { name: "Muhammad Faris Fatahillah", role: "Anggota", divisionId: "minat-dan-bakat-teknologi", divisionName: "Minat dan Bakat Teknologi", tier: "member" },
  ],
  multimedia: [
    { name: "Muhammad Naufal Tiftazani", role: "Ketua Divisi", divisionId: "multimedia", divisionName: "Multimedia", tier: "lead" },
    { name: "Muhammad Alif Al Furkani", role: "Wakil Ketua Divisi", divisionId: "multimedia", divisionName: "Multimedia", tier: "lead" },
    { name: "Muhammad Kafka Alfayed", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
    { name: "Usman Shiddiq", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
    { name: "Muhammad Ulwais Al Karni", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
    { name: "Radiansyah Putra", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
    { name: "Muhammad Abdan Fatih Saika", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
    { name: "Annur Mahardhika Putra", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
    { name: "M. Pasha", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
    { name: "Muharriel", role: "Anggota", divisionId: "multimedia", divisionName: "Multimedia", tier: "member" },
  ],
  "pengembangan-sumber-daya-mahasiswa": [
    { name: "Aldori Mifta", role: "Ketua Divisi", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "lead" },
    { name: "Syahri Ramadhan", role: "Wakil Ketua Divisi", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "lead" },
    { name: "Raihan Firnanda", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Isra Akmal Saputra", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Ahmad Azhar", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Arifa Nabila", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Nazil Ramadhan", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Syarifah Nazira Balqis Alhabsyi", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Salsabila", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Muhammmad Naufal Alifaturrafif", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Imam Al-Khalis", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "M. Ihsan", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Syakila Delina Hadisty", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Al Muttaqin", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Riyan Arya Syahputra", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "M. Zaki Asyafiq", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Nurul Annisa", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
    { name: "Zahara", role: "Anggota", divisionId: "pengembangan-sumber-daya-mahasiswa", divisionName: "Pengembangan Sumber Daya Mahasiswa", tier: "member" },
  ],
  kewirausahaan: [
    { name: "Syadid Multazam", role: "Ketua Divisi", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "lead" },
    { name: "M. Dhiyaulhaq Al Faiz", role: "Wakil Ketua Divisi", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "lead" },
    { name: "Fadya Zahira", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Maqfirah Mz", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Annisa Sri Mentari", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Muhammad Lazuardi Rafi", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "M. Aljir Riski", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Amira Fatini Br Pasaribu", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Dayan Fhuri", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Salsabila Asy Syifa", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Rajul Akhyar", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Cut Ismaton Nufus", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "M. Iqmal Maulana Saragih", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Rizky Fadhlu Ramadhanu", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
    { name: "Safar", role: "Anggota", divisionId: "kewirausahaan", divisionName: "Kewirausahaan", tier: "member" },
  ],
  "akademik-dan-keilmuan": [
    { name: "Fadzlun Ulfa Hafifah", role: "Ketua Divisi", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "lead" },
    { name: "Firly Lizarny", role: "Wakil Ketua Divisi", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "lead" },
    { name: "Ismi Chairunnisa", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Mutiah Nisa Putri", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Nabila Syarifa Sunardi", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Qomariyatun Nisa Khoiriyah", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Moza Warah", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Muhammad Fatih", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Maisarah", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Nurul Maqfirah", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "Muhammad Rizqa Aulia", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
    { name: "M. Naufal", role: "Anggota", divisionId: "akademik-dan-keilmuan", divisionName: "Akademik dan Keilmuan", tier: "member" },
  ],
};

export const TOTAL_MEMBERS =
  DPH_MEMBERS.length +
  Object.values(DIVISION_ROSTERS).reduce((acc, list) => acc + list.length, 0);
