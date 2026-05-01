import React from 'react';
import { 
  Building2, Users, Target, Rocket, 
  Lightbulb, ShieldCheck, Settings, 
  BookOpen, Code, Stethoscope, 
  Brain, Mic, Camera, BarChart3, 
  Handshake, CheckCircle2, Calendar,
  Clock, TrendingUp, AlertTriangle, ArrowRight
} from 'lucide-react';

const Title = ({ children, icon: Icon }) => (
  <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 border-b-4 border-accent inline-flex items-center gap-4 pb-2">
    {Icon && <Icon className="w-10 h-10 text-accent" />}
    {children}
  </h2>
);

const SwotGrid = ({ s, w, o, t }) => (
  <div className="grid grid-cols-2 gap-4 mt-6">
    <div className="bg-green-50 p-4 rounded-xl border border-green-200">
      <div className="flex items-center gap-2 text-green-700 font-bold mb-2">
        <TrendingUp className="w-5 h-5" /> Strengths
      </div>
      <p className="text-gray-700 text-sm">{s}</p>
    </div>
    <div className="bg-red-50 p-4 rounded-xl border border-red-200">
      <div className="flex items-center gap-2 text-red-700 font-bold mb-2">
        <AlertTriangle className="w-5 h-5" /> Weaknesses
      </div>
      <p className="text-gray-700 text-sm">{w}</p>
    </div>
    <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
      <div className="flex items-center gap-2 text-blue-700 font-bold mb-2">
        <Target className="w-5 h-5" /> Opportunities
      </div>
      <p className="text-gray-700 text-sm">{o}</p>
    </div>
    <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
      <div className="flex items-center gap-2 text-orange-700 font-bold mb-2">
        <ShieldCheck className="w-5 h-5" /> Threats
      </div>
      <p className="text-gray-700 text-sm">{t}</p>
    </div>
  </div>
);

const Timeline = ({ items }) => (
  <div className="flex flex-col gap-4 mt-6">
    <h3 className="text-xl font-bold text-primary flex items-center gap-2">
      <Clock className="w-5 h-5 text-accent" /> Timeline
    </h3>
    <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
      {items.map((item, idx) => (
        <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          <div className="flex items-center justify-center w-5 h-5 rounded-full border-4 border-white bg-accent shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10" />
          <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="font-bold text-primary">{item.time}</p>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProgramSlide = ({ title, purpose, time, timelineItems, swot }) => (
  <div className="w-full max-w-6xl">
    <Title icon={Rocket}>{title}</Title>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <div className="bg-primary text-white p-6 rounded-2xl shadow-lg mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <Target className="w-24 h-24" />
          </div>
          <h3 className="text-xl font-bold text-accent mb-2">Tujuan</h3>
          <p className="text-lg relative z-10">{purpose}</p>
          <div className="mt-4 flex items-center gap-2 text-white/80">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">{time}</span>
          </div>
        </div>
        <Timeline items={timelineItems} />
      </div>
      <div>
        <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-accent" /> Analisis SWOT
        </h3>
        <SwotGrid {...swot} />
      </div>
    </div>
  </div>
);

const HeroSlide = ({ title, subtitle, icon: Icon }) => (
  <div className="text-center w-full max-w-4xl mx-auto">
    <div className="inline-block p-6 rounded-full bg-primary/5 text-primary mb-8 shadow-inner border border-primary/10">
      <Icon className="w-24 h-24" />
    </div>
    <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 drop-shadow-sm">
      {title}
    </h1>
    {subtitle && (
      <p className="text-xl md:text-3xl text-gray-600 font-light border-t-2 border-accent inline-block pt-6">
        {subtitle}
      </p>
    )}
  </div>
);

// --- SLIDES ---

export const Slide1 = () => (
  <div className="text-center w-full max-w-5xl mx-auto">
    <div className="mb-8 relative inline-block">
      <div className="absolute inset-0 bg-accent rounded-full blur-2xl opacity-30 animate-pulse" />
      <Building2 className="w-32 h-32 text-primary relative z-10" />
    </div>
    <h1 className="text-6xl md:text-8xl font-black text-primary mb-6 tracking-tight">
      BEM FASTIKOM
    </h1>
    <h3 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-8 text-balance">
      Badan Eksekutif Mahasiswa<br />Fakultas Teknologi Informasi dan Komunikasi
    </h3>
    <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-lg text-gray-600">
      <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md border border-gray-100">
        <Rocket className="text-accent w-6 h-6" /> Motor Penggerak
      </div>
      <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md border border-gray-100">
        <Calendar className="text-accent w-6 h-6" /> Periode 2026
      </div>
      <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-md border border-gray-100">
        <Target className="text-accent w-6 h-6" /> Mewujudkan Mahasiswa Unggul
      </div>
    </div>
  </div>
);

export const Slide2 = () => (
  <div className="w-full max-w-5xl">
    <Title icon={Lightbulb}>Penjelasan Umum</Title>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {[
        { t: 'Lembaga Eksekutif', d: 'Tingkat fakultas yang menjadi wadah utama kegiatan mahasiswa.' },
        { t: 'Pelaksana Program', d: 'Menjalankan program kerja strategis mahasiswa.' },
        { t: 'Representasi', d: 'Menjadi wajah dan suara mahasiswa di tingkat fakultas.' },
        { t: 'Pengembangan', d: 'Fokus pada akademik, organisasi, dan sosial mahasiswa.' }
      ].map((item, i) => (
        <div key={i} className="flex gap-4 items-start bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
          <CheckCircle2 className="w-8 h-8 text-accent shrink-0" />
          <div>
            <h4 className="text-xl font-bold text-primary mb-1">{item.t}</h4>
            <p className="text-gray-600">{item.d}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const Slide3 = () => (
  <div className="w-full max-w-5xl">
    <Title icon={Settings}>Fungsi Utama</Title>
    <div className="flex flex-wrap justify-center gap-6 mt-12">
      {[
        { i: Rocket, t: 'Eksekutor Program Kerja' },
        { i: Users, t: 'Fasilitator Mahasiswa' },
        { i: Mic, t: 'Representatif Mahasiswa' },
        { i: Handshake, t: 'Penghubung Komunikasi' },
        { i: Lightbulb, t: 'Penggerak Perubahan' }
      ].map((Item, i) => (
        <div key={i} className="bg-white rounded-2xl p-8 shadow-lg border-b-4 border-accent w-64 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform">
          <div className="bg-primary/10 p-4 rounded-full mb-6">
            <Item.i className="w-12 h-12 text-primary" />
          </div>
          <h4 className="text-xl font-bold text-gray-800">{Item.t}</h4>
        </div>
      ))}
    </div>
  </div>
);

export const Slide4 = () => (
  <div className="w-full max-w-5xl text-center">
    <Title icon={Building2}>Struktur Organisasi</Title>
    <div className="flex flex-col items-center mt-12">
      <div className="bg-primary text-white font-bold text-2xl px-12 py-4 rounded-xl shadow-lg mb-8 relative">
        BPH (Badan Pengurus Harian)
        <div className="absolute -bottom-8 left-1/2 w-0.5 h-8 bg-gray-300"></div>
      </div>
      <div className="w-full h-0.5 bg-gray-300 max-w-4xl relative mb-8">
        {[20, 40, 60, 80, 100].map(p => (
          <div key={p} className="absolute top-0 w-0.5 h-8 bg-gray-300" style={{left: `${p}%`, transform: 'translateX(-50%)'}}></div>
        ))}
      </div>
      <div className="flex justify-between w-full max-w-5xl gap-4">
        {[
          { t: 'Akademik', i: BookOpen },
          { t: 'PSDM', i: Brain },
          { t: 'Medinfo', i: Camera },
          { t: 'Astrat', i: BarChart3 },
          { t: 'Humas', i: Handshake },
        ].map((d, i) => (
          <div key={i} className="flex flex-col items-center flex-1 bg-white p-6 rounded-xl shadow border border-gray-100 hover:border-accent hover:shadow-md transition-all">
            <d.i className="w-10 h-10 text-accent mb-4" />
            <span className="font-semibold text-primary text-lg">{d.t}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const Slide5 = () => <HeroSlide title="BPH" subtitle="Badan Pengurus Harian" icon={Users} />;

export const Slide6 = () => (
  <div className="w-full max-w-4xl">
    <Title icon={Users}>Fungsi BPH</Title>
    <div className="bg-gradient-to-br from-primary to-blue-900 rounded-3xl p-10 text-white shadow-2xl mt-8">
      <ul className="space-y-6">
        {[
          'Inti kepemimpinan organisasi & pusat kendali BEM',
          'Mengatur arah organisasi ke depan',
          'Pengambil keputusan strategis',
          'Koordinator antar divisi',
          'Menjaga komunikasi internal',
          'Mengontrol program kerja',
          'Evaluasi kinerja & penjaga stabilitas organisasi'
        ].map((item, i) => (
          <li key={i} className="flex items-center gap-4 text-xl">
            <div className="bg-accent rounded-full p-1"><CheckCircle2 className="w-6 h-6 text-primary" /></div>
            {item}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export const Slide7 = () => (
  <ProgramSlide
    title="Program – Halal Bihalal"
    purpose="Mempererat hubungan antar anggota"
    time="April 2026"
    timelineItems={[
      { time: 'Maret', desc: 'Persiapan acara' },
      { time: 'April', desc: 'Pelaksanaan' }
    ]}
    swot={{
      s: 'Mempererat silaturahmi',
      w: 'Sulit menyatukan waktu',
      o: 'Momentum rekonsiliasi',
      t: 'Partisipasi rendah'
    }}
  />
);

export const Slide8 = () => (
  <ProgramSlide
    title="Program – RAKER"
    purpose="Menentukan arah organisasi"
    time="Mei 2026"
    timelineItems={[
      { time: 'Awal Mei', desc: 'Penyusunan program' },
      { time: 'Pertengahan Mei', desc: 'Pelaksanaan' }
    ]}
    swot={{
      s: 'Arah organisasi jelas',
      w: 'Durasi panjang',
      o: 'Awal kolaborasi',
      t: 'Konflik internal'
    }}
  />
);

export const Slide9 = () => (
  <ProgramSlide
    title="Program – Rapat Bulanan"
    purpose="Evaluasi kinerja rutin"
    time="Setiap bulan"
    timelineItems={[
      { time: 'Setiap bulan', desc: 'Evaluasi progres' }
    ]}
    swot={{
      s: 'Kontrol organisasi',
      w: 'Sering tertunda',
      o: 'Deteksi masalah',
      t: 'Kejenuhan anggota'
    }}
  />
);

export const Slide10 = () => (
  <ProgramSlide
    title="Program – PDH"
    purpose="Identitas organisasi"
    time="Mei 2026"
    timelineItems={[
      { time: 'Mei', desc: 'Produksi & distribusi' }
    ]}
    swot={{
      s: 'Identitas kuat',
      w: 'Produksi lama',
      o: 'Branding',
      t: 'Kendala biaya'
    }}
  />
);

export const Slide11 = () => <HeroSlide title="Departemen Akademik" subtitle="Pusat Pengembangan Intelektual" icon={BookOpen} />;

export const Slide12 = () => (
  <ProgramSlide
    title="Workshop KTI"
    purpose="Meningkatkan kemampuan menulis ilmiah"
    time="Juli 2026"
    timelineItems={[
      { time: 'Mei', desc: 'Perencanaan' },
      { time: 'Juni', desc: 'Publikasi' },
      { time: 'Juli', desc: 'Pelaksanaan' }
    ]}
    swot={{
      s: 'Relevan dengan kebutuhan akademik',
      w: 'Kuota terbatas',
      o: 'Bekal untuk perlombaan',
      t: 'Minat peserta rendah'
    }}
  />
);

export const Slide13 = () => (
  <ProgramSlide
    title="TechConnect"
    purpose="Akses informasi teknologi"
    time="Sepanjang periode"
    timelineItems={[
      { time: 'Bulanan', desc: 'Update informasi teknologi' }
    ]}
    swot={{
      s: 'Informasi luas',
      w: 'Bergantung pihak luar',
      o: 'Kolaborasi',
      t: 'Konten berisiko tidak relevan'
    }}
  />
);

export const Slide14 = () => (
  <ProgramSlide
    title="Klinik Akademik"
    purpose="Membantu kesulitan belajar"
    time="Sepanjang periode"
    timelineItems={[
      { time: 'Bulanan', desc: 'Sesi konsultasi' }
    ]}
    swot={{
      s: 'Support system mahasiswa',
      w: 'Bergantung pada ketersediaan SDM',
      o: 'Membangun kedekatan mahasiswa',
      t: 'Mahasiswa kurang terbuka'
    }}
  />
);

export const Slide15 = () => <HeroSlide title="Departemen PSDM" subtitle="Pengembangan Karakter & Kepemimpinan" icon={Brain} />;

export const Slide16 = () => (
  <div className="w-full max-w-6xl">
    <Title icon={Brain}>Program PSDM</Title>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {[
        { t: 'LKMM-TD', d: 'Mei 2026', bg: 'bg-blue-50', desc: 'Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar untuk mencetak calon pemimpin baru yang berkarakter.' },
        { t: 'Upgrading', d: 'Juli 2026', bg: 'bg-yellow-50', desc: 'Peningkatan kapasitas dan bonding internal pengurus BEM agar lebih solid dalam menjalankan amanah.' },
        { t: 'Outbound', d: 'September 2026', bg: 'bg-green-50', desc: 'Kegiatan di luar ruangan untuk melatih team building, kerja sama, dan penyegaran fisik/mental.' },
        { t: 'Fastikom Festival', d: 'November 2026', bg: 'bg-purple-50', desc: 'Ajang perayaan kreativitas seni, olahraga, dan minat bakat seluruh mahasiswa FASTIKOM.' }
      ].map((p, i) => (
        <div key={i} className={`flex flex-col justify-center p-6 rounded-2xl shadow-sm border border-gray-100 ${p.bg}`}>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-2xl font-bold text-primary">{p.t}</h4>
            <span className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-gray-600 shadow-sm">{p.d}</span>
          </div>
          <p className="text-gray-700">{p.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const Slide17 = () => (
  <div className="w-full max-w-4xl">
    <Title icon={BarChart3}>SWOT PSDM</Title>
    <div className="mt-8">
      <SwotGrid 
        s="Program terstruktur"
        w="Keterbatasan fasilitas/waktu"
        o="Standarisasi kegiatan"
        t="Bentrok jadwal dengan akademik"
      />
    </div>
  </div>
);

export const Slide18 = () => (
  <div className="w-full max-w-6xl">
    <Title icon={Camera}>Departemen Medinfo</Title>
    <div className="mb-6 text-xl text-gray-600 border-l-4 border-accent pl-4">Publikasi informasi & Branding digital</div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {[
        { t: 'Publikasi', desc: 'Penyebaran informasi kegiatan, akademik, dan edaran kampus secara real-time ke seluruh mahasiswa.' },
        { t: 'Pamflet & Desain', desc: 'Pembuatan media visual yang menarik dan kreatif untuk mendukung kampanye setiap program kerja BEM.' },
        { t: 'Branding Digital', desc: 'Menjaga dan meningkatkan citra profesional BEM FASTIKOM di berbagai platform media sosial.' },
        { t: 'Media Event', desc: 'Peliputan, fotografi, dan pembuatan video after-movie dokumentasi menyeluruh untuk setiap acara.' }
      ].map((p, i) => (
        <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
          <h4 className="text-2xl font-bold text-primary mb-2">{p.t}</h4>
          <p className="text-gray-700">{p.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const Slide19 = () => (
  <div className="w-full max-w-4xl">
    <Title icon={BarChart3}>SWOT Medinfo</Title>
    <div className="mt-8">
      <SwotGrid 
        s="Distribusi informasi cepat"
        w="Tantangan konsistensi konten"
        o="Branding fakultas yang kuat"
        t="Tren digital yang cepat berubah"
      />
    </div>
  </div>
);

export const Slide20 = () => (
  <div className="w-full max-w-6xl">
    <Title icon={BarChart3}>Departemen Astrat</Title>
    <div className="mb-6 text-xl text-gray-600 border-l-4 border-accent pl-4">Analisis data & Pengolahan kebijakan</div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {[
        { t: 'Gerbang Aspirasi', desc: 'Platform pengumpulan dan tindak lanjut keluhan, kritik, serta masukan konstruktif dari mahasiswa.' },
        { t: 'Kajian Strategis', desc: 'Analisis mendalam mengenai isu-isu kampus dan kebijakan publik untuk menghasilkan sikap resmi BEM.' },
        { t: 'Monitoring Evaluasi', desc: 'Pemantauan dan penilaian indikator keberhasilan setiap program kerja seluruh divisi BEM secara objektif.' }
      ].map((p, i) => (
        <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
          <h4 className="text-xl font-bold text-primary mb-3">{p.t}</h4>
          <p className="text-gray-700 text-sm leading-relaxed">{p.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const Slide21 = () => (
  <div className="w-full max-w-4xl">
    <Title icon={BarChart3}>SWOT Astrat</Title>
    <div className="mt-8">
      <SwotGrid 
        s="Berbasis data yang kuat"
        w="Validasi data seringkali sulit"
        o="Melahirkan kebijakan yang tepat"
        t="Partisipasi mahasiswa rendah"
      />
    </div>
  </div>
);

export const Slide22 = () => (
  <div className="w-full max-w-6xl">
    <Title icon={Handshake}>Departemen Humas</Title>
    <div className="mb-6 text-xl text-gray-600 border-l-4 border-accent pl-4">Hubungan Internal & Eksternal Organisasi</div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {[
        { t: 'Public Relation', desc: 'Menjalin kerja sama strategis dengan pihak eksternal, sponsor, media partner, maupun instansi di luar kampus.' },
        { t: 'Srawung', desc: 'Kunjungan silaturahmi atau studi banding ke lembaga mahasiswa lain untuk bertukar pikiran dan inovasi organisasi.' },
        { t: 'Sarasehan', desc: 'Forum diskusi interaktif dan hangat yang mempertemukan mahasiswa dengan jajaran pimpinan serta birokrasi fakultas.' }
      ].map((p, i) => (
        <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
          <h4 className="text-xl font-bold text-primary mb-3">{p.t}</h4>
          <p className="text-gray-700 text-sm leading-relaxed">{p.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export const Slide23 = () => (
  <div className="w-full max-w-4xl">
    <Title icon={BarChart3}>SWOT Humas</Title>
    <div className="mt-8">
      <SwotGrid 
        s="Jaringan komunikasi yang luas"
        w="Membutuhkan komunikasi kompleks"
        o="Terciptanya kolaborasi baru"
        t="Potensi miskomunikasi"
      />
    </div>
  </div>
);

export const Slide24 = () => (
  <div className="w-full max-w-5xl text-center">
    <Title icon={Target}>Kesimpulan</Title>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 text-left">
      <div className="bg-primary text-white p-8 rounded-3xl shadow-xl flex flex-col justify-center">
        <h4 className="text-3xl font-bold text-accent mb-4">Sistem Organisasi</h4>
        <p className="text-xl">Terstruktur rapi di mana setiap divisi memiliki peran spesifik dan saling melengkapi.</p>
      </div>
      <div className="bg-white border-2 border-primary p-8 rounded-3xl shadow-xl flex flex-col justify-center">
        <h4 className="text-3xl font-bold text-primary mb-4">Terintegrasi</h4>
        <p className="text-xl text-gray-700">Setiap elemen saling terhubung untuk menciptakan mahasiswa unggul, aktif, dan berdaya saing.</p>
      </div>
    </div>
  </div>
);

export const Slide25 = () => (
  <div className="w-full max-w-5xl text-center">
    <div className="mb-12">
      <Rocket className="w-24 h-24 text-accent mx-auto animate-bounce" />
    </div>
    <div className="relative">
      <span className="absolute -top-12 -left-8 text-8xl text-gray-200 font-serif">"</span>
      <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight relative z-10">
        Kami tidak hanya membangun program kerja, tetapi membangun <span className="text-accent underline decoration-4">sistem</span> yang mampu mencetak mahasiswa yang siap menghadapi tantangan masa depan dengan ilmu, karakter, dan jaringan yang kuat.
      </h2>
      <span className="absolute -bottom-20 -right-8 text-8xl text-gray-200 font-serif">"</span>
    </div>
    <div className="mt-16 text-gray-500 font-semibold tracking-widest uppercase">
      Terima Kasih
    </div>
  </div>
);
