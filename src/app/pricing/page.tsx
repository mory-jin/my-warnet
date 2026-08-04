'use client';

import { useState, MouseEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function PricingPage() {
  const router = useRouter();

  // State untuk toggle status Weekday / Weekend
  const [isWeekend, setIsWeekend] = useState<boolean>(false);

  const handleBack = (e: MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    router.back();
  };

  // Data Paket Waktu
  const weekdayPackages = [
    { title: 'Paket Pagi Hemat', price: '25K', time: '07.00 - 11.00', duration: '4 Jam', desc: 'Gas gaming pagi biar mood naik seharian!', highlight: true },
    { title: 'Paket Siang Santai', price: '30K', time: '11.00 - 16.00', duration: '5 Jam', desc: 'Istirahat siang makin seru sambil mabar.', highlight: true },
    { title: 'Paket Malam Gaming', price: '50K', time: '22.00 - 06.00', duration: '8 Jam', desc: 'Puas begadang tanpa perlu risau kuota waktu 🔥', highlight: true },
  ];

  const weekendPackages = [
    { title: 'Paket Pagi Weekend', price: '30K', time: '07.00 - 11.00', duration: '4 Jam', desc: 'Weekend pagi push rank makin maksimal!', highlight: true },
    { title: 'Paket Siang Weekend', price: '35K', time: '11.00 - 16.00', duration: '5 Jam', desc: 'Mabar liburan akhir pekan bareng teman-teman!', highlight: true },
    { title: 'Paket Malam Weekend', price: '55K', time: '22.00 - 06.00', duration: '8 Jam', desc: 'Marathon gaming weekend tanpa batas 🔥', highlight: true },
  ];

  const activePackages = isWeekend ? weekendPackages : weekdayPackages;

  return (
    <section className="min-h-screen py-20 px-4 bg-[#050b14] text-white relative overflow-hidden font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
      
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#0221d1]/15 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[3000ms]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[4000ms] delay-700" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] mask-image-[radial-gradient(ellipse_80%_80%_at_50%_50%,#000_60%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* BACK BUTTON */}
        <div className="mb-10">
          <button
            onClick={handleBack}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-neutral-300 hover:text-white font-medium text-sm transition-all duration-300 ease-out backdrop-blur-xl hover:shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:-translate-x-1"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali
          </button>
        </div>

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-5 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
            PRICING LIST
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-cyan-300 via-blue-400 to-[#0221d1] bg-clip-text text-transparent drop-shadow-sm tracking-tight leading-tight">
            Paket Harga Sky Moon Net
          </h1>
          <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
            Harga turun bareng hujan 🌧️ — performa tetap maksimal 🚀
            <br className="hidden sm:inline" />
            Pilih paket terbaik sesuai waktu bermain favoritmu.
          </p>
        </div>

        {/* PAKET WAKTU MAIN */}
        <div className="mb-24">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Paket Waktu Main</h2>
            <p className="text-neutral-400 text-sm mt-2">Main lebih lama dengan tarif per-jam lebih hemat</p>
          </div>

          {/* TOGGLE SWITCHER WEEKDAY / WEEKEND */}
          <div className="flex justify-center mb-12">
            <div className="bg-[#010914] p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl inline-flex items-center gap-2 shadow-xl">
              <button
                type="button"
                onClick={() => setIsWeekend(false)}
                className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ease-out ${
                  !isWeekend
                    ? 'bg-gradient-to-r from-[#0221d1] to-blue-600 text-white shadow-[0_0_20px_rgba(2,33,209,0.5)]'
                    : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                🗓️ Weekday (Sen - Jum)
              </button>

              <button
                type="button"
                onClick={() => setIsWeekend(true)}
                className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ease-out ${
                  isWeekend
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                    : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                🔥 Weekend (Sab - Ming)
              </button>
            </div>
          </div>

          {/* GRID CARD PAKET */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {activePackages.map((p, i) => (
              <div
                key={i}
                className={`relative rounded-3xl p-8 lg:p-10 border backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-2 flex flex-col justify-between ${
                  p.highlight
                    ? 'border-[#0221d1]/50 bg-gradient-to-b from-[#0221d1]/20 via-[#010914] to-[#010914] shadow-[0_0_40px_rgba(2,33,209,0.2)] hover:shadow-[0_0_60px_rgba(2,33,209,0.4)] z-10'
                    : 'border-white/[0.05] bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]'
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3.5 right-8 bg-gradient-to-r from-cyan-400 to-[#0221d1] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] border border-cyan-300/30">
                    {isWeekend ? 'WEEKEND DEAL' : 'BEST DEAL'}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-neutral-400 text-sm mb-8 leading-relaxed">{p.desc}</p>
                  
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className={`text-5xl font-black ${p.highlight ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-200' : 'text-white'}`}>
                      {p.price}
                    </span>
                    <span className="text-neutral-500 font-medium text-sm">/ paket</span>
                  </div>

                  <ul className="text-neutral-300 text-sm space-y-4 mb-10 border-t border-white/[0.05] pt-8 flex-1">
                    <li className="flex items-center gap-3 group">
                      <div className="w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors text-cyan-400 text-xs">⏱</div>
                      <span>Durasi <strong className="text-white">{p.duration}</strong> full</span>
                    </li>
                    <li className="flex items-center gap-3 group">
                      <div className="w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors text-cyan-400 text-xs">🕒</div>
                      <span>Jam Bermain: <strong className="text-white">{p.time}</strong></span>
                    </li>
                    <li className="flex items-center gap-3 group">
                      <div className="w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors text-cyan-400 text-xs">🎮</div>
                      <span>Bebas pilih semua game</span>
                    </li>
                  </ul>
                </div>

                <div className={`w-full py-3 px-4 rounded-xl text-center text-xs font-bold tracking-wide transition-colors ${
                  isWeekend 
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
                    : 'bg-[#0221d1]/20 text-cyan-300 border border-[#0221d1]/30'
                }`}>
                  {isWeekend ? 'Berlaku Sabtu & Minggu (Tidak berlaku Tgl Merah)' : 'Berlaku Senin - Jumat'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION HARGA REGULER (NON-MEMBER) */}
        <div className="mb-16">
          <div className="bg-white/[0.02] backdrop-blur-3xl border border-white/[0.05] hover:border-white/10 rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 bg-white/5 px-3 py-1 rounded-md border border-white/10">
                Non-Member Rate
              </span>
              <h3 className="text-2xl font-extrabold text-white">Tarif Reguler / Personal</h3>
              <p className="text-sm text-neutral-400 max-w-xl">
                Berlaku untuk pengunjung umum tanpa akun member. Bebas main kapan saja tanpa syarat pendaftaran.
              </p>
            </div>

            <div className="flex items-center gap-4 bg-black/40 px-8 py-5 rounded-2xl border border-white/[0.05] shrink-0">
              <div className="text-center md:text-right">
                <div className="text-3xl font-black text-white">10K</div>
                <div className="text-xs text-neutral-400 font-medium">per jam</div>
              </div>
            </div>
          </div>
        </div>

        {/* MEMBER PACKAGE */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Paket Member Spesial</h2>
            <p className="text-neutral-400 text-sm mt-2">Gunakan akun member untuk potongan tarif permanen & fleksibel</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
            {[
              { title: 'Member Regular', price: '8K', unit: '/ jam', perHour: 'Normal 10K / jam', discount: 'Diskon 2K / jam', popular: true, desc: 'Solusi paling fleksibel untuk main per-jam lebih murah.' },
              { title: 'Member 6 Jam', price: '45K', unit: '/ paket', perHour: 'Rata-rata 7.5K / jam', discount: 'Hemat 2.5K / jam', popular: true, desc: 'Cocok buat kamu yang pengen mabar panjang seharian.' },
              { title: 'Member 10 Jam', price: '70K', unit: '/ paket', perHour: 'Rata-rata 7K / jam', discount: 'Hemat 3K / jam', popular: false, desc: 'Opsi paling hemat buat simpan saldo jam bermain.' }
            ].map((m, i) => (
              <div
                key={i}
                className={`relative rounded-3xl p-6 lg:p-8 border backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-2 flex flex-col justify-between ${
                  m.popular
                    ? 'border-[#0221d1]/50 bg-gradient-to-b from-[#0221d1]/10 via-[#010914] to-[#010914] shadow-[0_15px_30px_-15px_rgba(2,33,209,0.3)]'
                    : 'border-white/[0.05] bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]'
                }`}
              >
                {m.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-[#0221d1] text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-[0_0_15px_rgba(2,33,209,0.5)]">
                    POPULAR
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold text-neutral-100 mb-2">{m.title}</h3>
                  <p className="text-xs text-neutral-400 mb-6 leading-relaxed">{m.desc}</p>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black text-white">{m.price}</span>
                    <span className="text-neutral-500 font-medium text-xs">{m.unit}</span>
                  </div>

                  <div className="text-xs space-y-2.5 mb-8 text-neutral-400 bg-black/40 p-4 rounded-2xl border border-white/[0.02]">
                    <p className="flex justify-between items-center">
                      <span>Tarif dasar:</span>
                      <span className="text-neutral-300 font-medium">{m.perHour}</span>
                    </p>
                    <p className="flex justify-between items-center text-cyan-400 font-medium">
                      <span>Keuntungan:</span>
                      <span>{m.discount}</span>
                    </p>
                  </div>
                </div>

                <div className="text-center text-[11px] font-medium text-neutral-500 border-t border-white/[0.05] pt-4">
                  *Biaya pendaftaran awal member 3K (1x saja)
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA (DISCORD) */}
        <div className="bg-white/[0.02] backdrop-blur-3xl border border-white/[0.05] rounded-[2rem] p-8 md:p-14 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-lg bg-[#5865F2]/10 blur-[100px] pointer-events-none rounded-full" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#5865F2]/10 border border-[#5865F2]/20 text-[#5865F2] text-xs font-bold uppercase tracking-widest mb-6">
              💬 Official Community & Booking
            </div>
            
            <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
              Mau Booking PC atau Request Game?
            </h3>
            
            <p className="text-neutral-400 text-base md:text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
              Bergabunglah ke server Discord kami untuk <strong className="text-white font-bold">booking slot bermain</strong>, request instalasi game favoritmu, serta cari teman mabar!
            </p>
            
            <a
              href="https://discord.gg/CxDEkExqgP"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-white bg-[#5865F2] hover:bg-[#4752C4] transition-all duration-300 ease-out shadow-[0_15px_30px_-10px_rgba(88,101,242,0.6)] hover:shadow-[0_20px_40px_-10px_rgba(88,101,242,0.8)] hover:-translate-y-1 group"
            >
              <svg className="w-6 h-6 fill-current group-hover:scale-110 transition-transform duration-300 ease-out" viewBox="0 0 24 24">
                <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.211.375-.444.864-.608 1.249a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.249.077.077 0 00-.079-.037 19.736 19.736 0 00-4.885 1.515.07.07 0 00-.032.027C.533 9.045-.32 13.58.099 18.057a.082.082 0 00.031.056 19.9 19.9 0 006.012 3.03.077.077 0 00.084-.027c.462-.63.873-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.201 13.201 0 01-1.872-.9.077.077 0 01-.008-.127c.126-.095.252-.194.372-.291a.074.074 0 01.077-.01c3.927 1.793 8.18 1.793 12.061 0a.073.073 0 01.078.009c.12.098.246.197.372.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.899.077.077 0 00-.04.107c.36.698.772 1.364 1.225 1.994a.076.076 0 00.084.028 19.86 19.86 0 006.012-3.03.077.077 0 00.032-.055c.5-5.177-.838-9.673-3.548-13.66a.061.061 0 00-.031-.028zM8.02 15.331c-1.183 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.095 2.156 2.418 0 1.334-.955 2.419-2.156 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.095 2.156 2.418 0 1.334-.946 2.419-2.156 2.419z"/>
              </svg>
              Join Discord untuk Booking & Request
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
