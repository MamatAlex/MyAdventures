const STORAGE_KEY = 'schoolSiteData';

const defaultData = {
  hero: {
    title: 'Selamat Datang di SMA Nusantara',
    subtitle: 'Sekolah yang membangun karakter, kreativitas, dan kemandirian.',
    ctaText: 'Daftar Sekarang',
    ctaLink: '#kontak',
    highlights: [
      { id: 'students', label: 'Siswa Aktif', value: 820 },
      { id: 'teachers', label: 'Guru & Staf', value: 75 },
      { id: 'alumni', label: 'Alumni Bangga', value: 5200 }
    ]
  },
  school: {
    name: 'SMA Nusantara',
    motto: 'Cerdas, Berkarakter, Berprestasi',
    principal: 'Ibu Rani Kartika, M.Pd',
    address: 'Jl. Merdeka No. 45, Jakarta',
    phone: '(021) 123-4567',
    email: 'info@smanusantara.sch.id',
    about:
      'SMA Nusantara adalah sekolah menengah atas yang berkomitmen menghadirkan pendidikan berkualitas dengan memadukan akademik unggul, karakter kuat, dan kreativitas tanpa batas.'
  },
  programs: [
    {
      id: 'prog-1',
      name: 'Program Sains Terapan',
      level: 'IPA',
      description: 'Laboratorium modern, kelas riset mingguan, dan pembinaan olimpiade sains.'
    },
    {
      id: 'prog-2',
      name: 'Program Sosial Humaniora',
      level: 'IPS',
      description: 'Pendalaman ekonomi, sosiologi, dan sejarah dengan project berbasis komunitas.'
    },
    {
      id: 'prog-3',
      name: 'Bahasa & Kreativitas',
      level: 'Bahasa',
      description: 'Kelas debat, jurnalistik, dan produksi konten untuk mengasah komunikasi global.'
    }
  ],
  news: [
    {
      id: 'news-1',
      title: 'Juara 1 Lomba Debat Provinsi',
      date: '2025-02-15',
      category: 'Prestasi',
      summary: 'Tim debat SMA Nusantara berhasil meraih juara 1 tingkat provinsi dan melaju ke nasional.'
    },
    {
      id: 'news-2',
      title: 'Penerimaan Peserta Didik Baru 2025',
      date: '2025-03-01',
      category: 'Pengumuman',
      summary: 'Pendaftaran PPDB dibuka mulai 10 Maret dengan jalur akademik, prestasi, dan zonasi.'
    }
  ],
  testimonials: [
    {
      id: 'testi-1',
      name: 'Nadia (Alumni 2020)',
      text: 'Guru-guru di SMA Nusantara selalu mendukung ide kreatif dan membimbing sampai tuntas.'
    },
    {
      id: 'testi-2',
      name: 'Dimas (Siswa XI IPA)',
      text: 'Fasilitas lab lengkap membuat belajar sains jadi menyenangkan dan aplikatif.'
    }
  ]
};

function deepClone(data) {
  return JSON.parse(JSON.stringify(data));
}

export function getData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return deepClone(defaultData);
  try {
    const parsed = JSON.parse(raw);
    return {
      hero: parsed.hero || deepClone(defaultData.hero),
      school: parsed.school || deepClone(defaultData.school),
      programs: parsed.programs || deepClone(defaultData.programs),
      news: parsed.news || deepClone(defaultData.news),
      testimonials: parsed.testimonials || deepClone(defaultData.testimonials)
    };
  } catch (err) {
    console.warn('Tidak dapat membaca data tersimpan, menggunakan bawaan.', err);
    return deepClone(defaultData);
  }
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetData() {
  localStorage.removeItem(STORAGE_KEY);
}

export function generateId(prefix) {
  const random = Math.random().toString(36).slice(2, 7);
  const timestamp = Date.now().toString(36);
  return `${prefix}-${timestamp}-${random}`;
}
