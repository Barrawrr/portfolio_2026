export type WorkItem = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  links?: { label: string; href: string }[];
  ratio: "portrait" | "landscape"; // bentuk semua gambar di karya ini
  images: { label: string; src: string }[]; // src kosong = kotak abu-abu
};

export const works: WorkItem[] = [
  {
    slug: "Karya 1",
    title: "Erwin Rommel: The Desert Fox",
    subtitle: "[Project Mata Kuliah]",
    description: "Deskripsi singkat proyek lo di sini, dari konsep sampai hasil akhir.",
    features: ["Artikel sejarah tokoh", "Alternatif poster series", "Art katalog pilihan", "Book jacket biografi"],
    ratio: "portrait",
    images: [
      { label: "Poster", src: "" },
      { label: "Katalog", src: "" },
    ],
  },
  {
    slug: "karya-2",
    title: "Project Motion Grafis",
    subtitle: "[Project Mata Kuliah]",
    description: "Membuat Infografis sekaligus Motion Grafis tema Biografi tokoh.",
    features: ["Infografis", "Motion Grafis"],
    links: [{ label: "Lihat Karya Saya", href: "https://www.arsenal.com/" }],
    ratio: "portrait",
    images: [
      { label: "Infografis", src: "" },

      { label: "Motion Grafis", src: "" },
    ],
  },
  {
    slug: "karya-3",
    title: "EPUB Interaktif",
    subtitle: "[Project Mata Kuliah]",
    description: "Deskripsi singkat proyek kedua.",
    features: ["Interaktif Animasi Belajar Bahasa", "Interaktif Cerita Pendek"],
    ratio: "landscape",
    images: [
      { label: "Belajar Bahasa: Gaelik", src: "" },
      { label: "Cerita: Christmas Truce 1914", src: "" },
    ],
  },
  {
    slug: "karya-4",
    title: "Majalah Edisi Spesial Arsenal FC 2026 'YA GUNNERS YA!!!'",
    subtitle: "[Project Mata Kuliah]",
    description: "Deskripsi singkat proyek kedua.",
    features: ["Interaktif Animasi Belajar Bahasa", "Interaktif Cerita Pendek"],
    ratio: "portrait",
    images: [{ label: "Majalah", src: "" }],
  },
  {
    slug: "karya-5",
    title: "Fotografi",
    subtitle: "[Project Mata Kuliah]",
    description: "Deskripsi singkat proyek kedua.",
    features: ["Teknik Dasar", "Komposisi Dasar"],
    ratio: "landscape",
    images: [
      { label: "Selective Focus", src: "" },
      { label: "Light Trail", src: "" },
      { label: "Leading Line", src: "" },
      { label: "Dead Center", src: "" },
    ],
  },
  {
    slug: "karya-6",
    title: "Piala Dunia 2026 Desain",
    subtitle: "[Personal Project]",
    description: "Deskripsi singkat proyek kedua.",
    features: ["Teknik Dasar", "Komposisi Dasar", "Teknik Dasar", "Komposisi Dasar"],
    ratio: "portrait",
    images: [
      { label: "Matchday Poster England v Norway", src: "" },
      { label: "Matchday Poster France v England", src: "" },
      { label: "Matchday Poster Netherlands v Morocco ", src: "" },
      { label: "Matchday Poster Jude Bellingham", src: "" },
    ],
  },
  {
    slug: "karya-00",
    title: "Editorial",
    subtitle: "[Project Mata Kuliah]",
    description: "Deskripsi singkat proyek kedua.",
    features: ["Teknik Dasar", "Komposisi Dasar", "Teknik Dasar", "Komposisi Dasar"],
    ratio: "portrait",
    images: [
      { label: "Project 9 indent", src: "" },
      { label: "Tugas 13", src: "" },
    ],
  },
  {
    slug: "karya-00",
    title: "Poster Literasi",
    subtitle: "[Project Mata Kuliah]",
    description: "Deskripsi singkat proyek kedua.",
    features: ["Teknik Dasar", "Komposisi Dasar", "Teknik Dasar", "Komposisi Dasar"],
    ratio: "portrait",
    images: [
      { label: "Alternatif 1", src: "" },
      { label: "Alternatif 2", src: "" },
    ],
  },
];
