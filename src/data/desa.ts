export interface StatistikItem {
  id: string;
  label: string;
  value: string;
  unit: string;
  description: string;
}

export interface PerangkatDesa {
  id: string;
  nama: string;
  jabatan: string;
  tugas?: string;
  nip?: string;
  inisial: string;
  foto?: string;
}

export interface BatasWilayah {
  arah: "Utara" | "Selatan" | "Timur" | "Barat";
  wilayah: string;
  keterangan: string;
}

export interface PotensiItem {
  id: string;
  nama: string;
  kategori: "Wisata" | "UMKM" | "Pertanian";
  deskripsi: string;
  lokasi: string;
  hargaAtauInfo: string;
  whatsapp: string;
  pelakuUsaha: string;
  gambar?: string;
  model3d?: string;
}

export interface BeritaItem {
  slug: string;
  judul: string;
  kategori: "Pengumuman" | "Kegiatan" | "Pembangunan" | "Pelayanan";
  tanggal: string;
  penulis: string;
  ringkasan: string;
  konten: string[];
}

export interface LayananItem {
  id: string;
  nama: string;
  estimasiWaktu: string;
  biaya: string;
  deskripsi: string;
  persyaratan: string[];
  prosedur: string[];
}

export const desaData = {
  identitas: {
    nama: "Cibungur",
    namaLengkap: "Desa Cibungur",
    kecamatan: "Kecamatan Parungponteng",
    kabupaten: "Kabupaten Tasikmalaya",
    provinsi: "Provinsi Jawa Barat",
    kodePos: "46185",
    inisial: "DC",
    tagline:
      "Portal Informasi Resmi Pemerintahan, Pelayanan Publik, dan Potensi Wilayah Desa Cibungur.",
    deskripsiSingkat:
      "Mewujudkan tata kelola pemerintahan desa yang transparan, akuntabel, dan melayani seluruh lapisan masyarakat secara profesional.",
  },
  kontak: {
    alamat: "Jl. Raya Cibungur No. 12, Kec. Parungponteng, Kab. Tasikmalaya, Jawa Barat 46185",
    telepon: "(0265) 541-045",
    whatsapp: "6281234567890",
    email: "desacibungur@gmail.com",
    web3formsKey: "20b8a263-91df-4865-9358-05d24db66b48",
    website: "https://cibungur.desa.id",
    jamOperasional: [
      { hari: "Senin - Kamis", jam: "08.00 - 15.30 WIB" },
      { hari: "Jumat", jam: "08.00 - 16.00 WIB" },
      { hari: "Sabtu - Minggu", jam: "Tutup (Layanan Darurat via WhatsApp)" },
    ],
    koordinatEmbed:
      "https://www.google.com/maps?q=Desa+Cibungur,+Parungponteng,+Tasikmalaya&output=embed",
  },
  statistik: [
    {
      id: "penduduk",
      label: "Jumlah Penduduk",
      value: "5.541",
      unit: "Jiwa",
      description: "Tersebar di 7 Dusun wilayah Desa Cibungur",
    },
    {
      id: "luas",
      label: "Luas Wilayah",
      value: "6,66",
      unit: "Km²",
      description: "Setara 666 Ha pada ketinggian ±500 mdpl",
    },
    {
      id: "wilayah",
      label: "Dusun / RW / RT",
      value: "7 / 14 / 31",
      unit: "Wilayah",
      description: "Cibungur, Panagan, Ciwalini, Tanjungwangi, Pasangrahan, Nangorak, Nagaratengah",
    },
    {
      id: "umkm",
      label: "UKM & BUMDes",
      value: "6",
      unit: "Unit Usaha",
      description: "5 kelompok usaha UKM, 1 BUMDes, serta 7 Kelompok Tani",
    },
  ] as StatistikItem[],
  sambutan: {
    namaKepalaDesa: "Cecep",
    jabatan: "Kepala Desa Cibungur",
    periode: "Tahun 2021 - Sekarang",
    inisial: "C",
    foto: "/images/perangkat/kades-cecep.jpeg",
    kutipan:
      "Mewujudkan Desa Cibungur yang sejahtera, religius, mandiri dan berbudaya serta terdepan dalam pembangunan.",
    isi: [
      "Assalamu'alaikum Warahmatullahi Wabarakatuh. Salam sejahtera bagi kita semua.",
      "Puji syukur kita panjatkan ke hadirat Tuhan Yang Maha Esa atas rahmat-Nya sehingga website resmi Pemerintah Desa Cibungur ini dapat hadir sebagai sarana informasi dan komunikasi antara pemerintah desa dengan seluruh masyarakat.",
      "Melalui portal digital ini, kami berupaya menghadirkan keterbukaan informasi publik, mempermudah akses layanan administrasi kependudukan, serta mempromosikan potensi unggulan Desa Cibungur.",
      "Kami mengajak seluruh elemen masyarakat untuk terus mengedepankan musyawarah, mufakat, dan gotong royong dalam setiap program pembangunan desa.",
    ],
  },
  profil: {
    sejarah: [
      "Desa Cibungur merupakan hasil pemekaran dari Desa Cigunung pada tahun 1979. Nama Cibungur diambil dari tokoh kharismatik H. Irsyad dan pohon bungur yang dahulu berbunga serempak di musim kemarau.",
      "Pusat pemerintahan desa awalnya berada di Rancabakir (1979), berpindah ke Cihonje (1990), dan sejak tahun 2002 berlokasi di Kp. Pabasi hingga sekarang.",
    ],
    sejarahMilestones: [
      {
        tahun: "1979",
        judul: "Pemekaran Desa",
        deskripsi:
          "Desa Cibungur dimekarkan dari Desa Cigunung. Nama Cibungur diambil dari tokoh kharismatik H. Irsyad dan pohon bungur yang dahulu berbunga serempak di musim kemarau.",
      },
      {
        tahun: "1990",
        judul: "Pusat Pemerintahan ke Cihonje",
        deskripsi:
          "Pusat pemerintahan desa yang semula berada di Rancabakir berpindah ke Cihonje.",
      },
      {
        tahun: "2002",
        judul: "Menetap di Kp. Pabasi",
        deskripsi:
          "Sejak tahun 2002, pusat pemerintahan desa berlokasi di Kp. Pabasi hingga sekarang.",
      },
    ],
    visi: "Mewujudkan Desa Cibungur yang sejahtera, religius, mandiri dan berbudaya serta terdepan dalam pembangunan.",
    misi: [
      "Mengedepankan musyawarah dan mufakat dalam kehidupan sehari-hari baik dengan pemerintahan maupun dengan masyarakat.",
      "Meningkatkan profesionalitas dan mengaktifkan seluruh perangkat desa.",
      "Mewujudkan perekonomian dan kesejahteraan warga desa berbasis agrobisnis.",
      "Meningkatkan pelayanan kesehatan masyarakat desa melalui peranan posyandu yang ada di Desa Cibungur.",
      "Meningkatkan kehidupan warga desa secara dinamis, berakhlak mulia dan berbudaya.",
    ],
    perangkatDesa: [
      {
        id: "kades",
        nama: "Cecep",
        jabatan: "Kepala Desa Cibungur",
        tugas:
          "Memimpin penyelenggaraan pemerintahan, pembangunan, dan pelayanan masyarakat desa.",
        inisial: "C",
      },
      {
        id: "sekdes",
        nama: "Jajang Nurmansyah",
        jabatan: "Sekretaris Desa",
        tugas:
          "Mengoordinasikan administrasi pemerintahan desa serta mengelola kesekretariatan dan pelaporan.",
        nip: "19850817060720050001",
        inisial: "JN",
        foto: "/images/perangkat/media_1796953794994_402f9274.jpg",
      },
      {
        id: "kaur-keu",
        nama: "Lia Sri Mulyati",
        jabatan: "Kaur Keuangan",
        tugas:
          "Mengelola administrasi keuangan, anggaran, dan aset desa secara tertib dan transparan.",
        nip: "19900126060720050004",
        inisial: "LS",
        foto: "/images/perangkat/media_1796953794990_fae599ff.jpg",
      },
      {
        id: "kaur-per",
        nama: "Fahmi Mubarok",
        jabatan: "Kaur Perencanaan",
        tugas:
          "Menyusun perencanaan pembangunan desa serta memantau dan mengevaluasi program kegiatan.",
        nip: "19870819060720050017",
        inisial: "FM",
        foto: "/images/perangkat/media_1796953794993_f9df6be7.jpg",
      },
      {
        id: "kaur-tu",
        nama: "Satria Banyu Pamungkas",
        jabatan: "Kaur TU dan Umum",
        tugas:
          "Mengelola administrasi umum, kepegawaian, kearsipan, dan urusan rumah tangga desa.",
        inisial: "SB",
        foto: "/images/perangkat-nobg/satria-banyu-pamungkas.png",
      },
      {
        id: "kasi-kesra",
        nama: "Adam Sayidul Karim",
        jabatan: "Kasi Kesejahteraan",
        tugas:
          "Menangani program kesejahteraan sosial, pemberdayaan masyarakat, dan penanggulangan kemiskinan.",
        nip: "19931001060720050016",
        inisial: "AS",
        foto: "/images/perangkat/media_1796953794972_20e3eb5b.jpg",
      },
      {
        id: "kasi-pel",
        nama: "Enceng",
        jabatan: "Kasi Pelayanan",
        tugas:
          "Mengelola pelayanan publik, penyuluhan, serta penanganan aspirasi dan pengaduan warga.",
        nip: "19700407060720050003",
        inisial: "E",
        foto: "/images/perangkat/media_1796953794994_8cb3ba0a.jpg",
      },
      {
        id: "kasi-pem",
        nama: "Sandiyana",
        jabatan: "Kasi Pemerintahan",
        tugas:
          "Menangani administrasi kependudukan, ketenteraman, dan ketertiban masyarakat.",
        nip: "19840313060720050019",
        inisial: "S",
        foto: "/images/perangkat/media_1796953794989_e52ef4fb.jpg",
      },
      {
        id: "kadus-cibungur",
        nama: "Rostaman",
        jabatan: "Kepala Wilayah Dusun Cibungur",
        tugas:
          "Mengoordinasikan pemerintahan, pembangunan, dan pelayanan masyarakat di wilayah Dusun Cibungur.",
        nip: "19700509060720050008",
        inisial: "R",
        foto: "/images/perangkat/media_1796953794995_c3676587.jpg",
      },
      {
        id: "kadus-panagan",
        nama: "Najmudin",
        jabatan: "Kepala Wilayah Dusun Panagan",
        tugas:
          "Mengoordinasikan pemerintahan, pembangunan, dan pelayanan masyarakat di wilayah Dusun Panagan.",
        nip: "19720311060720050009",
        inisial: "N",
        foto: "/images/perangkat/media_1796953794961_73f2cc90.jpg",
      },
      {
        id: "kadus-ciwalini",
        nama: "Darojat",
        jabatan: "Kepala Wilayah Dusun Ciwalini",
        tugas:
          "Mengoordinasikan pemerintahan, pembangunan, dan pelayanan masyarakat di wilayah Dusun Ciwalini.",
        nip: "19780415060720050007",
        inisial: "D",
        foto: "/images/perangkat/media_1796953795013_ce53ed97.jpg",
      },
      {
        id: "kadus-tanjungwangi",
        nama: "Wawan",
        jabatan: "Kepala Wilayah Dusun Tanjungwangi",
        tugas:
          "Mengoordinasikan pemerintahan, pembangunan, dan pelayanan masyarakat di wilayah Dusun Tanjungwangi.",
        nip: "19680202060720050011",
        inisial: "W",
        foto: "/images/perangkat/media_1796953795007_a3a74264.jpg",
      },
      {
        id: "kadus-pasangrahan",
        nama: "Abdul Hamid",
        jabatan: "Kepala Wilayah Dusun Pasangrahan",
        tugas:
          "Mengoordinasikan pemerintahan, pembangunan, dan pelayanan masyarakat di wilayah Dusun Pasangrahan.",
        nip: "19810309060720050015",
        inisial: "AH",
        foto: "/images/perangkat/media_1796953794950_cd6fd0ef.jpg",
      },
      {
        id: "kadus-nangorak",
        nama: "Abdul Jajang Nurjaman",
        jabatan: "Kepala Wilayah Dusun Nangorak",
        tugas:
          "Mengoordinasikan pemerintahan, pembangunan, dan pelayanan masyarakat di wilayah Dusun Nangorak.",
        nip: "19930705060720050018",
        inisial: "AJ",
        foto: "/images/perangkat/media_1796953794956_09c77665.jpg",
      },
      {
        id: "kadus-nagaratengah",
        nama: "Eris",
        jabatan: "Kepala Wilayah Dusun Nagaratengah",
        tugas:
          "Mengoordinasikan pemerintahan, pembangunan, dan pelayanan masyarakat di wilayah Dusun Nagaratengah.",
        nip: "19880604060720050014",
        inisial: "ER",
        foto: "/images/perangkat/media_1796953794971_41f1c03d.jpg",
      },
    ] as PerangkatDesa[],
    geografis: {
      deskripsi:
        "Desa Cibungur terletak pada ketinggian rata-rata 65 meter di atas permukaan laut dengan topografi datar hingga landai. Iklim tropis dengan curah hujan sedang mendukung aktivitas pertanian serta pengembangan kawasan niaga dan permukiman.",
      batasWilayah: [
        {
          arah: "Utara",
          wilayah: "Desa Cikopo",
          keterangan: "Berbatasan langsung dengan jalur arteri utama",
        },
        {
          arah: "Selatan",
          wilayah: "Desa Bungursari",
          keterangan: "Berbatasan dengan kawasan permukiman dan lahan hijau",
        },
        {
          arah: "Timur",
          wilayah: "Desa Dangdeur",
          keterangan: "Dibatasi oleh aliran Sungai Cikao",
        },
        {
          arah: "Barat",
          wilayah: "Desa Cinangka",
          keterangan: "Berbatasan dengan area perkebunan rakyat",
        },
      ] as BatasWilayah[],
    },
  },
  potensi: [
    {
      id: "umkm-ijud",
      nama: "Kerupuk Singkong Ijud",
      kategori: "UMKM",
      deskripsi:
        "Kerupuk singkong renyah buatan Ijud dengan cita rasa gurih dan tekstur yang pas untuk camilan keluarga.",
      lokasi: "Desa Cibungur, Kec. Parungponteng",
      hargaAtauInfo: "Harga via WhatsApp",
      whatsapp: "6281234567890",
      pelakuUsaha: "Kerupuk Singkong Ijud",
      gambar: "/images/produk/kerupuk-singkong-ijud.png",
      model3d: "/models/kerupuk-singkong-ijud.glb",
    },
    {
      id: "umkm-opak-bu-uwoh",
      nama: "Opak Bu Uwoh",
      kategori: "UMKM",
      deskripsi:
        "Opak tradisional buatan Bu Uwoh dengan bahan pilihan, renyah, dan cocok dinikmati bersama teh hangat.",
      lokasi: "Desa Cibungur, Kec. Parungponteng",
      hargaAtauInfo: "Harga via WhatsApp",
      whatsapp: "6281234567890",
      pelakuUsaha: "Opak Bu Uwoh",
      gambar: "/images/produk/opak-bu-uwoh.png",
      model3d: "/models/opak-bu-uwoh.glb",
    },
    {
      id: "umkm-sale-pisang",
      nama: "Sale Pisang",
      kategori: "UMKM",
      deskripsi:
        "Sale pisang khas Desa Cibungur yang manis, gurih, dan renyah, dibuat dari pisang pilihan.",
      lokasi: "Desa Cibungur, Kec. Parungponteng",
      hargaAtauInfo: "Harga via WhatsApp",
      whatsapp: "6281234567890",
      pelakuUsaha: "Sale Pisang",
      // Sementara memakai model Ijud sampai file model Sale Pisang tersedia.
      model3d: "/models/kerupuk-singkong-ijud.glb",
    },
    {
      id: "pot-1",
      nama: "Taman Wisata Alam Situ Cibungur",
      kategori: "Wisata",
      deskripsi:
        "Kawasan wisata danau alami yang dilengkapi dengan jalur pejalan kaki, saung keluarga, dan area kuliner tradisional khas Tasikmalaya.",
      lokasi: "Dusun II, RW 04",
      hargaAtauInfo: "Tiket Masuk Rp 10.000",
      whatsapp: "6281234567891",
      pelakuUsaha: "BUMDes Cibungur Mandiri",
    },
    {
      id: "pot-4",
      nama: "Agrowisata Kebun Jambu Kristal",
      kategori: "Pertanian",
      deskripsi:
        "Lahan pertanian terpadu penghasil jambu kristal organik dengan kualitas premium dan layanan petik buah langsung di kebun.",
      lokasi: "Dusun IV, RW 09",
      hargaAtauInfo: "Rp 18.000 / kg",
      whatsapp: "6281234567894",
      pelakuUsaha: "Kelompok Tani Harapan Jaya",
    },
    {
      id: "pot-5",
      nama: "Beras Organik Padi Pandan Wangi",
      kategori: "Pertanian",
      deskripsi:
        "Hasil panen petani lokal yang dibudidayakan secara ramah lingkungan tanpa pestisida kimia sintetis.",
      lokasi: "Dusun IV, RT 28/RW 09",
      hargaAtauInfo: "Rp 75.000 / 5 kg",
      whatsapp: "6281234567895",
      pelakuUsaha: "Gapoktan Tani Makmur",
    },
    {
      id: "pot-6",
      nama: "Kampung Kuliner Sore Cibungur",
      kategori: "Wisata",
      deskripsi:
        "Pusat jajanan rakyat yang tertata rapi, menghadirkan beragam kuliner tradisional dan modern setiap akhir pekan.",
      lokasi: "Lapangan Balai Desa",
      hargaAtauInfo: "Buka Jumat - Minggu",
      whatsapp: "6281234567896",
      pelakuUsaha: "Paguyuban Pedagang Desa",
    },
  ] as PotensiItem[],
  berita: [
    {
      slug: "musyawarah-perencanaan-pembangunan-desa-2026",
      judul: "Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) Tahun Anggaran 2026",
      kategori: "Pengumuman",
      tanggal: "14 November 2026",
      penulis: "Sekretariat Desa Cibungur",
      ringkasan:
        "Pemerintah Desa Cibungur bersama BPD dan perwakilan masyarakat menyepakati prioritas pembangunan infrastruktur dan pemberdayaan ekonomi untuk tahun 2026.",
      konten: [
        "Pemerintah Desa Cibungur telah menyelenggarakan Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) bertempat di Aula Balai Desa Cibungur. Kegiatan ini dihadiri oleh Kepala Desa, Badan Permusyawaratan Desa (BPD), tokoh masyarakat, perwakilan RT/RW, serta unsur Karang Taruna dan PKK.",
        "Dalam forum tersebut, disepakati beberapa program prioritas yang akan dilaksanakan pada tahun anggaran 2026, antara lain perbaikan drainase lingkungan di Dusun II, peningkatan jalan usaha tani di Dusun IV, serta penambahan alokasi pelatihan digitalisasi bagi pelaku UMKM lokal.",
        "Kepala Desa Cibungur menegaskan bahwa seluruh usulan yang masuk telah melalui tahap verifikasi lapangan agar penggunaan Dana Desa tepat sasaran dan memberikan manfaat langsung bagi kesejahteraan masyarakat.",
      ],
    },
    {
      slug: "layanan-administrasi-kependudukan-terpadu-akhir-pekan",
      judul: "Jadwal Pelayanan Administrasi Kependudukan Terpadu di Balai Desa",
      kategori: "Pelayanan",
      tanggal: "08 November 2026",
      penulis: "Kasi Pemerintahan",
      ringkasan:
        "Informasi jadwal pelayanan perekaman KTP elektronik dan pembaruan Kartu Keluarga bekerja sama dengan Disdukcapil Kabupaten Tasikmalaya.",
      konten: [
        "Dalam rangka meningkatkan tertib administrasi kependudukan, Pemerintah Desa Cibungur bekerja sama dengan Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil) Kabupaten Tasikmalaya akan mengadakan layanan jemput bola di Balai Desa Cibungur.",
        "Masyarakat yang belum memiliki KTP elektronik, mengalami kerusakan fisik kartu, atau membutuhkan pembaruan data Kartu Keluarga dapat hadir langsung dengan membawa dokumen persyaratan asli berupa fotokopi KK dan surat pengantar dari RT/RW setempat.",
        "Pelayanan ini tidak dipungut biaya apa pun (gratis) dan diharapkan dapat dimanfaatkan oleh warga yang memiliki keterbatasan waktu pada hari kerja.",
      ],
    },
    {
      slug: "pelatihan-pemasaran-digital-umkm-desa-cibungur",
      judul: "Pelatihan Pemasaran Digital dan Pengemasan Produk bagi Pelaku UMKM",
      kategori: "Kegiatan",
      tanggal: "02 November 2026",
      penulis: "BUMDes Cibungur Mandiri",
      ringkasan:
        "Sebanyak 45 pelaku UMKM mengikuti pelatihan foto produk, manajemen media sosial, dan pendaftaran usaha berbasis NIB.",
      konten: [
        "BUMDes Cibungur Mandiri menyelenggarakan pelatihan peningkatan kapasitas bagi 45 pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) yang tersebar di empat dusun di Desa Cibungur.",
        "Materi yang diberikan mencakup teknik pengambilan foto produk menggunakan ponsel pintar, strategi pemasaran melalui lokapasar (marketplace), serta pendampingan pembuatan Nomor Induk Berusaha (NIB) secara daring.",
        "Dengan adanya pelatihan ini, produk-produk unggulan Desa Cibungur diharapkan memiliki daya saing yang lebih kuat serta mampu menjangkau pasar yang lebih luas.",
      ],
    },
    {
      slug: "kerja-bakti-serentak-bersih-lingkungan-antisipasi-musim-hujan",
      judul: "Gerakan Kerja Bakti Serentak Antisipasi Musim Penghujan",
      kategori: "Pembangunan",
      tanggal: "25 Oktober 2026",
      penulis: "Kasi Kesejahteraan",
      ringkasan:
        "Seluruh warga dari 32 RT bergotong royong membersihkan saluran air dan memangkas ranting pohon guna mencegah genangan air.",
      konten: [
        "Memasuki awal musim penghujan, Pemerintah Desa Cibungur menginisiasi gerakan kerja bakti serentak yang dilaksanakan di seluruh wilayah RT dan RW.",
        "Kegiatan difokuskan pada normalisasi saluran drainase, pembersihan tumpukan sampah di gorong-gorong, serta perapian dahan pohon di sepanjang jalan utama desa yang berpotensi membahayakan pengguna jalan.",
        "Partisipasi aktif warga menunjukkan kuatnya semangat gotong royong dalam menjaga kebersihan dan keselamatan lingkungan bersama.",
      ],
    },
  ] as BeritaItem[],
  layanan: [
    {
      id: "ktp-kk",
      nama: "Surat Pengantar Pembuatan / Pembaruan KTP & Kartu Keluarga",
      estimasiWaktu: "1 Hari Kerja",
      biaya: "Gratis (Rp 0)",
      deskripsi:
        "Layanan penerbitan surat pengantar resmi dari Pemerintah Desa untuk pengurusan KTP-el baru, hilang, rusak, maupun pembaruan data Kartu Keluarga di tingkat Kecamatan/Disdukcapil.",
      persyaratan: [
        "Surat Pengantar asli dari Ketua RT dan Ketua RW setempat.",
        "Fotokopi Kartu Keluarga (KK) terbaru sebanyak 1 lembar.",
        "Fotokopi Akta Kelahiran / Ijazah terakhir (untuk pembaruan data).",
        "Surat Keterangan Kehilangan dari Kepolisian (khusus KTP/KK hilang).",
      ],
      prosedur: [
        "Warga menyiapkan berkas persyaratan lengkap dari RT/RW.",
        "Menyerahkan berkas ke loket Pelayanan Umum Balai Desa Cibungur.",
        "Petugas memverifikasi data dan mencetak surat pengantar resmi.",
        "Penandatanganan oleh Kepala Desa atau Sekretaris Desa.",
      ],
    },
    {
      id: "sktm",
      nama: "Surat Keterangan Tidak Mampu (SKTM)",
      estimasiWaktu: "1 Hari Kerja",
      biaya: "Gratis (Rp 0)",
      deskripsi:
        "Surat keterangan resmi yang digunakan untuk keperluan pengajuan bantuan pendidikan (KIP/beasiswa), jaminan kesehatan (BPJS PBI), atau keringanan biaya rumah sakit.",
      persyaratan: [
        "Surat Pengantar asli dari Ketua RT dan Ketua RW setempat.",
        "Fotokopi KTP dan Kartu Keluarga (KK) pemohon.",
        "Surat pernyataan tidak mampu yang ditandatangani pemohon.",
        "Dokumen pendukung tujuan pengajuan (misalnya surat tagihan/pengantar sekolah atau rumah sakit).",
      ],
      prosedur: [
        "Mengajukan permohonan ke RT/RW untuk verifikasi kondisi sosial ekonomi.",
        "Membawa berkas ke Balai Desa pada jam operasional.",
        "Verifikasi oleh Kasi Kesejahteraan Desa Cibungur.",
        "Penerbitan dan pengesahan SKTM oleh Pemerintah Desa.",
      ],
    },
    {
      id: "sku",
      nama: "Surat Keterangan Usaha (SKU)",
      estimasiWaktu: "1 Hari Kerja",
      biaya: "Gratis (Rp 0)",
      deskripsi:
        "Dokumen legalitas tingkat desa yang menerangkan keberadaan dan jenis usaha warga, sering digunakan sebagai syarat pengajuan kredit perbankan (KUR) atau pembuatan NIB.",
      persyaratan: [
        "Surat Pengantar asli dari Ketua RT dan Ketua RW setempat.",
        "Fotokopi KTP pemilik usaha.",
        "Fotokopi Kartu Keluarga (KK).",
        "Foto tempat usaha atau produk yang dijalankan.",
      ],
      prosedur: [
        "Melaporkan jenis dan alamat usaha kepada Ketua RT/RW.",
        "Menyerahkan berkas persyaratan ke loket pelayanan Balai Desa.",
        "Petugas mencatat data usaha dalam buku register UMKM desa.",
        "Surat Keterangan Usaha diterbitkan dan ditandatangani pejabat berwenang.",
      ],
    },
    {
      id: "domisili",
      nama: "Surat Keterangan Domisili",
      estimasiWaktu: "1 Hari Kerja",
      biaya: "Gratis (Rp 0)",
      deskripsi:
        "Surat keterangan resmi yang menyatakan bahwa seseorang atau suatu badan usaha benar-benar berdomisili di wilayah administratif Desa Cibungur.",
      persyaratan: [
        "Surat Pengantar asli dari Ketua RT dan Ketua RW setempat.",
        "Fotokopi KTP dan Kartu Keluarga (KK).",
        "Surat Keterangan Pindah (SKPWNI) bagi warga pendatang yang belum ber-KTP setempat.",
        "Surat kontrak/sewa rumah (jika berstatus mengontrak).",
      ],
      prosedur: [
        "Melapor ke Ketua RT/RW tempat tinggal saat ini.",
        "Mengisi formulir permohonan di loket pelayanan Balai Desa.",
        "Verifikasi kelengkapan dokumen oleh petugas pelayanan.",
        "Pengesahan Surat Keterangan Domisili oleh Kepala Desa/Sekretaris Desa.",
      ],
    },
  ] as LayananItem[],
};
