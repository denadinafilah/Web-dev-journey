const SWEET_CONFIG = {
  brandName: "Sweet Consultant",
  whatsappNumber: "6281385256121",
  normalPace: "Normal pengerjaan: 8–12 hari",
  inrushOptions: [
    "Inrush 1 hari: 100k",
    "Inrush 2–3 hari: 80k",
    "Inrush 4–5 hari: 60k",
    "Inrush 6–7 hari: 40k"
  ]
};

const ETHICS_ITEMS = [
  {
    title: "Anti Manipulasi Data",
    desc: "Tidak menerima request manipulasi data dalam bentuk apa pun."
  },
  {
    title: "Pengumpulan Data Klien",
    desc: "Pengumpulan data tidak dilakukan oleh kami."
  },
  {
    title: "Kerahasiaan Aman",
    desc: "Dokumen, draf, dan informasi klien dijaga kerahasiaannya."
  },
  {
    title: "Wajib DP 50%",
    desc: "Pengerjaan dimulai setelah DP 50% sesuai kesepakatan."
  },
  {
    title: "Sesuai Kesepakatan Awal",
    desc: "Alur dan ruang lingkup pengerjaan mengikuti kesepakatan awal."
  }
];

const SERVICE_SERIES = [
  {
    id: "sweet-thesis",
    category: "riset",
    name: "SweetThesis",
    badge: "Skripsi & Proposal",
    description:
      "Pendampingan penyusunan proposal, full thesis, maupun per bab terpisah sesuai skema variabel.",
    packages: [
      {
        title: "SweetStart — Proposal Pack (Bab I–III)",
        tag: "",
        items: [
          "2 Variabel: 1.500k",
          "3 Variabel Biasa: 2.250k",
          "3 Variabel (Mediator): 2.800k",
          "3 Variabel (Moderator): 3.000k"
        ]
      },
      {
        title: "SweetJourney — Full-Thesis (Bab I–V)",
        tag: "",
        items: [
          "2 Variabel (Hubungan): 2.350k",
          "2 Variabel (Peran/Pengaruh): 2.500k",
          "3 Variabel (Peran/Pengaruh): 3.400k",
          "3 Variabel (Mediator): 4.800k",
          "3 Variabel (Moderator): 5.200k"
        ]
      },
      {
        title: "SweetFocus — Per-Bab (Terpisah)",
        tag: "",
        items: [
              "2 Variabel (Hubungan): <br> Bab I,II,III →  600k | Bab IV → 650k | Bab V → 300k",
              "2 Variabel (Peran/Pengaruh): <br> Bab I,II,III →  600k | Bab IV → 750k | Bab V → 350k",
              "3 Variabel (Peran/Pengaruh): <br> Bab I,II,III →  800k | Bab IV → 850k |Bab V → 400k",
              "3 Variabel (Mediator): <br> Bab I,II,III →  1.000k | Bab IV → 1.100k |Bab V → 450k",
              "3 Variabel (Moderator): <br> Bab I,II,III → 1.100k | Bab IV → 1.200k | Bab V → 500k"
            ]
          },
        ]
  },

 {
    id: "sweet-format",
    category: "riset",
    name: "SweetFormat",
    badge: "Layout & Bahasa Ilmiah",
    description:
      "Kerapihan tata letak sesuai template kampus, daftar otomatis, bahasa baku akademik, dan finalisasi file.",
    packages: [
      {
        title: "SweetLayout — Basic",
        tag: "75k",
        items: [
          "Penomoran halaman otomatis, margin & spasi sesuai template kampus",
          "Heading & subheading rapi"
        ]
      },
      {
        title: "SweetIndex — Pack",
        tag: "75k",
        items: [
          "Daftar isi", 
          "Daftar tabel", 
          "Daftar gambar",
          "lampiran otomatis"
        ]
      },
      {
        title: "SweetIndex — Polish",
        tag: "100k",
        items: [
          "Bahasa baku akademik", 
          "EYD/PUEBI", 
          "kalimat tidak efektif",
          "konsistensi istilah ilmiah"
        ]
      },
      {
        title: "SweetFinal — Touch",
        tag: "100k",
        items: [
          "Daftar isi, tabel & gambar", 
          "penomoran halaman lengkap", 
          "layout & margin", "perapihan bahasa",
          "File siap cetak & upload PDF + Word"
        ]
      }
    ]
  },

  {
    id: "sweet-data",
    category: "riset",
    name: "SweetData",
    badge: "Olah Data & Bimbingan",
    description:
      "Bantuan pengolahan data (Bab IV), interpretasi hasil, pilot study, perhitungan CVI, hingga sesi bimbingan.",
    packages: [
      {
        title: "Basic — Olah Data ONLY (Bab IV)",
        tag: "",
        items: [
          "2 Variabel (Hubungan): 300k",
          "2 Variabel (Peran/Pengaruh): 350k",
          "3 Variabel (Peran/Pengaruh): 400k",
          "3 Variabel (Mediator): 500k",
          "3 Variabel (Moderator): 550k"
        ]
      },
      {
        title: "Plus — Interpretasi ONLY (Bab IV)",
        tag: "",
        items: [
          "2 Variabel (Hubungan): 350k",
          "2 Variabel (Peran/Pengaruh): 400k",
          "3 Variabel (Peran/Pengaruh): 450k",
          "3 Variabel (Mediator): 600k",
          "3 Variabel (Moderator): 650k"
        ]
      },
      {
        title: "Tambahan Riset & Bimbingan",
        tag: "",
        items: [
          "Pilot Study: 150k",
          "Perhitungan CVI: 150k",
          "Sesi bimbingan/belajar: 75k per jam"
        ]
      },
    ]
  },

  {
    id: "sweet-revision",
    category: "riset",
    name: "SweetRevision",
    badge: "Revisi Naskah",
    description:
      "Perbaikan bahasa, alur argumen, sinkronisasi bagian, serta persiapan sempro dan sidang.",
    packages: [
      {
        title: "SweetFix Light",
        tag: "100k-150k",
        items: [
          "Perbaikan bahasa", 
          "alur paragraf", 
          "format & typo",
          "1× revisi lanjutan"
        ]
      },
      {
        title: "SweetFix Deep",
        tag: "300 -600k",
        items: [
          "Revisi latar belakang", 
          "rumusan masalah",
          "variabel & teori", 
          "metode",
          "2× revisi"
        ]
      },
      {
        title: "SweetFix Final",
        tag: "200k – 750k",
        items: [
          "Revisi total Bab I–III",
          "Sinkron judul, variabel & metode",
          "Siap sempro / sidang",
          "2× revisi"
        ]
      }
    ]
  },

{
    id: "sweet-design",
    category: "desain",
    name: "SweetDesign",
    badge: "PPT, Poster & Canva",
    description:
      "Desain presentasi, poster/flyer/infografis, dan custom design di Canva.",
    packages: [
      {
        title: "SweetSlide — PPT & Presentation Design",
        tag: "",
        items: [
          "1–5 slide: 30k",
          "6–10 slide: 50k",
          "11–20 slide: 100k",
          "21–30 slide: 150k",
          "30 slide: Start 200k"
        ]
      },
      {
        title: "SweetPoster — Poster / Flyer / Infographic",
        tag: "",
        items: [
          "Simple: 30k",
          "Medium: 50k",
          "Complex: 75k",
          "Infografis: Start 50k"
        ]
      },
      {
        title: "Custom Canva Design",
        tag: "",
        items: [
          "1 design: 30k",
          "3 designs: 75k",
          "5 designs: 100k",
          "Custom template: Start 50k"
        ]
      }
    ]
  },

  {
    id: "sweet-career",
    category: "karier",
    name: "SweetCareer",
    badge: "CV, Porto & Interview",
    description:
      "Pembuatan dan review CV/portofolio serta latihan wawancara kerja.",
    packages: [
      {
        title: "SweetCV — CV Creation",
        tag: "",
        items: [
          "Basic CV: 50k",
          "ATS CV: 75k",
          "ATS + Design: 100k",
          "Premium CV: 150k"
        ]
      },
      {
        title: "SweetPorto — Portofolio Creation",
        tag: "",
        items: [
          "Review & Layout: 75k",
          "Basic: 100k",
          "Full Portfolio: 150k",
          "Premium: 250k"
        ]
      },
      {
        title: "SweetReview — CV/Porto Review & Mock Interview",
        tag: "",
        groups: [
          {
            groupLabel: "Review",
            rows: [
              "CV 30k",
              "Porto 50k",
              "CV+Porto 75k",
              "CV+Porto+LinkedIn 100k"
            ]
          },
          {
            groupLabel: "Mock Interview",
            rows: [
              "Basic 75k",
              "Feedback 100k",
              "Intensive 150k",
              "2× Session 200k"
            ]
          }
        ]
      }
    ]
  },

  {
    id: "career-bundle",
    category: "karier",
    name: "Career Bundle",
    badge: "Paket Bundling",
    description:
      "Kombinasi layanan karier praktis untuk persiapan melamar kerja lebih menyeluruh.",
    packages: [
      {
        title: "Starter",
        tag: "125k",
        items: [
          "CV",
          "Review",
          "Interview Tips"
        ]
      },
      {
        title: "Ready",
        tag: "250k",
        items: [
          "CV",
          "Portfolio",
          "LinkedIn",
          "Interview Preparation"
        ]
      },
      {
        title: "Glow Up",
        tag: "400k",
        items: [
          "CV",
          "Portfolio",
          "LinkedIn",
          "Mock Interview",
          "1-on-1 Consultation"
        ]
      }
    ]
  },
  {
    id: "sweet-talent",
    category: "karier",
    name: "SweetTalent",
    badge: "Konsultasi Karier",
    description:
      "Pendampingan strategi karier, personal branding, dan persiapan interview.",
    packages: [
      {
        title: "Basic",
        tag: "100k",
        items: [
          "Career consultation",
          "CV review",
          "Career advice"
        ]
      },
      {
        title: "Plus",
        tag: "150k",
        items: [
          "Career consultation",
          "CV + portfolio review",
          "Personal branding",
          "Interview preparation"
        ]
      },
      {
        title: "Premium",
        tag: "250k",
        items: [
          "1-on-1 intensive session",
          "CV + portfolio + LinkedIn",
          "Career strategy",
          "Mock interview",
          "Personalized action plan"
        ]
      }
    ]
  },
];