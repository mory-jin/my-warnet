'use client';

import { useState, useEffect, MouseEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handler Smooth Scrolling Navbar
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handler Navigasi ke Halaman Lokasi (/lokasi)
  const handleGoToLocation = (e?: MouseEvent<HTMLElement>): void => {
    if (e) e.preventDefault();
    router.push('/location');
  };

  // Handler Navigasi ke Halaman Booking Discord (/booking)
  const handleGoToBooking = (e?: MouseEvent<HTMLElement>): void => {
    if (e) e.preventDefault();
    router.push('/booking');
  };

  const handleViewPackages = (e?: MouseEvent<HTMLElement>): void => {
    if (e) e.preventDefault();
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050b14] text-white selection:bg-cyan-500/30 selection:text-cyan-100 relative overflow-x-hidden font-sans">
      
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#0221d1]/15 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[3000ms]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[4000ms] delay-700" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] mask-image-[radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Floating Sticky Socials (Desktop) */}
      <aside className="hidden lg:flex flex-col gap-4 fixed right-6 top-1/2 -translate-y-1/2 z-50 bg-white/[0.02] backdrop-blur-xl p-3 rounded-2xl border border-white/[0.05] shadow-2xl">
        {[
          { name: 'Instagram', href: 'https://www.instagram.com/skymoon_net/?hl=id', icon: 'https://cdn-icons-png.flaticon.com/512/174/174855.png', color: 'hover:border-pink-500/50 hover:shadow-[0_0_15px_rgba(236,72,153,0.3)]' },
          { name: 'TikTok', href: 'https://www.tiktok.com/@skymoon_nett?_r=1&_t=ZS-917HJwFJMxR', icon: 'https://cdn-icons-png.flaticon.com/512/3046/3046121.png', color: 'hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]' },
          { name: 'Discord', href: 'https://discord.gg/58kmgW4sW8', icon: 'https://cdn-icons-png.flaticon.com/512/5968/5968756.png', color: 'hover:border-indigo-500/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)]' },
        ].map((social, idx) => (
          <a
            key={idx}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-11 h-11 rounded-xl bg-white/[0.03] transition-all duration-300 ease-out hover:-translate-x-1 border border-white/[0.05] flex items-center justify-center ${social.color} group relative`}
            title={social.name}
          >
            <img src={social.icon} alt={social.name} className="w-5 h-5 object-contain group-hover:scale-110 transition-transform duration-300 ease-out" />
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-neutral-900/90 text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out translate-x-2 group-hover:translate-x-0 whitespace-nowrap border border-white/10 pointer-events-none shadow-xl">
              {social.name}
            </span>
          </a>
        ))}
      </aside>

      {/* Header / Navbar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#050b14]/70 backdrop-blur-xl border-b border-white/[0.05] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={(e) => handleNavClick(e as any, 'hero')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0221d1] to-cyan-400 p-[1px] shadow-[0_0_20px_rgba(2,33,209,0.3)]">
              <div className="w-full h-full bg-[#010914] rounded-[11px] flex items-center justify-center p-1.5 overflow-hidden">
                <img
                  src="/LOGO2.png"
                  alt="Sky Moon Net Logo"
                  className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                />
              </div>
            </div>
            <span className="font-bold text-xl tracking-wider bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
              Sky Moon <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]">Net</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-sm font-medium text-neutral-400 tracking-wide">
            {['Beranda', 'Fasilitas', 'Paket Harga', 'Kontak'].map((item, i) => {
              const ids = ['hero', 'features', 'pricing', 'contact'];
              return (
                <a 
                  key={i} 
                  href={`#${ids[i]}`} 
                  onClick={(e) => handleNavClick(e, ids[i])} 
                  className="hover:text-cyan-300 transition-colors duration-300 ease-out cursor-pointer relative group py-2 px-1"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 ease-out group-hover:w-full rounded-full" />
                </a>
              )
            })}
          </nav>

          <button
            onClick={handleGoToBooking}
            className="px-6 py-2.5 bg-gradient-to-r from-[#0221d1] to-blue-600 hover:from-blue-600 hover:to-[#0221d1] text-white font-semibold rounded-xl text-sm transition-all duration-500 ease-out shadow-[0_0_20px_rgba(2,33,209,0.3)] hover:shadow-[0_0_30px_rgba(2,33,209,0.5)] hover:-translate-y-0.5"
          >
            Booking Now
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 pt-20">
        
        {/* Hero Section */}
        <section id="hero" className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-16">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            
            {/* Logo Wrapper */}
            <div className={`transition-all duration-1000 ease-out transform ${mounted ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'}`}>
              <div className="relative w-36 h-36 mx-auto mb-8 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#0221d1] to-cyan-400 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700 animate-pulse" />
                <div className="relative w-full h-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-5 flex items-center justify-center shadow-2xl transition-transform duration-700 ease-out group-hover:scale-105">
                  <img
                    src="/LOGO2.png"
                    alt="Sky Moon Net Logo"
                    className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]"
                  />
                </div>
              </div>
            </div>

            {/* Badge Status */}
            <div className={`inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-1000 ease-out delay-200 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              NEW GAMING ZONE IN NEGARA, BALI
            </div>

            {/* Title */}
            <h1 className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1] transition-all duration-1000 ease-out delay-300 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              ELEVATE YOUR <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-[#0221d1] bg-clip-text text-transparent drop-shadow-sm">
                GAMING EXPERIENCE
              </span>
            </h1>

            <p className={`text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 ease-out delay-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              Nikmati sensasi bermain game dengan PC high-end, jaringan super cepat, dan lingkungan bermain yang nyaman 24/7.
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 transition-all duration-1000 ease-out delay-700 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              
              {/* 1. Tombol Cek Paket Harga */}
              <button
                onClick={handleViewPackages}
                className="w-full sm:w-auto px-8 py-4 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/10 rounded-2xl font-bold text-neutral-200 transition-all duration-300 ease-out hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Cek Paket Harga
              </button>

              {/* 2. Tombol Booking -> Mengarahkan ke /booking */}
              <button
                onClick={handleGoToBooking}
                className="w-full sm:w-auto px-8 py-4 bg-[#5865F2] hover:bg-[#4752C4] rounded-2xl font-bold text-white transform hover:-translate-y-1 transition-all duration-300 ease-out shadow-[0_10px_30px_-10px_rgba(88,101,242,0.6)] flex items-center justify-center gap-2 group"
              >
                <svg className="w-5 h-5 fill-current group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24">
                  <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.211.375-.444.864-.608 1.249a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.249.077.077 0 00-.079-.037 19.736 19.736 0 00-4.885 1.515.07.07 0 00-.032.027C.533 9.045-.32 13.58.099 18.057a.082.082 0 00.031.056 19.9 19.9 0 006.012 3.03.077.077 0 00.084-.027c.462-.63.873-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.201 13.201 0 01-1.872-.9.077.077 0 01-.008-.127c.126-.095.252-.194.372-.291a.074.074 0 01.077-.01c3.927 1.793 8.18 1.793 12.061 0a.073.073 0 01.078.009c.12.098.246.197.372.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.899.077.077 0 00-.04.107c.36.698.772 1.364 1.225 1.994a.076.076 0 00.084.028 19.86 19.86 0 006.012-3.03.077.077 0 00.032-.055c.5-5.177-.838-9.673-3.548-13.66a.061.061 0 00-.031-.028zM8.02 15.331c-1.183 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.095 2.156 2.418 0 1.334-.955 2.419-2.156 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.095 2.156 2.418 0 1.334-.946 2.419-2.156 2.419z"/>
                </svg>
                Booking
              </button>

              {/* 3. Tombol Lihat Lokasi */}
              <button
                onClick={handleGoToLocation}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#0221d1] to-blue-600 hover:from-blue-600 hover:to-[#0221d1] rounded-2xl font-bold text-white transform hover:-translate-y-1 transition-all duration-300 ease-out shadow-[0_10px_40px_-10px_rgba(2,33,209,0.8)] flex items-center justify-center gap-3 group"
              >
                Lihat Lokasi
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>

            {/* Quick Stats Banner */}
            <div className={`pt-16 mt-8 border-t border-white/[0.05] max-w-4xl mx-auto transition-all duration-1000 ease-out delay-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
                {[
                  { label: 'Spesifikasi', val: 'RTX Series', hasAsterisk: false },
                  { label: 'Koneksi Internet', val: '500 Mbps', hasAsterisk: true },
                  { label: 'Jam Operasional', val: '24/7 ', hasAsterisk: false },
                  { label: 'Sistem', val: 'CCBoot Diskless', hasAsterisk: false },
                ].map((stat, i) => (
                  <div key={i} className="text-center group">
                    <div className="text-2xl md:text-3xl font-black text-white inline-flex items-center justify-center group-hover:text-cyan-300 transition-colors duration-300">
                      {stat.val}
                      {stat.hasAsterisk && (
                        <sup className="text-cyan-500 text-lg font-bold ml-1">*</sup>
                      )}
                    </div>
                    <div className="text-xs text-neutral-500 font-semibold uppercase tracking-widest mt-2 group-hover:text-neutral-400 transition-colors duration-300">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 px-4 max-w-7xl mx-auto relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0221d1]/5 rounded-full blur-[150px] pointer-events-none" />
          
          <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">STANDAR ESPORTS</h2>
            <p className="text-4xl md:text-5xl font-black tracking-tight text-white">
              Fasilitas Kelas Premium
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {[
              { icon: "💻", title: "PC Gaming High-End", description: "NVIDIA RTX 3050, Intel Core Processors & AMD Ryzen Processors, 16GB RAM DDR4 dengan sistem CCBoot-Booster terakselerasi." },
              { icon: "🌐", title: "Koneksi Ultra Fast", description: "500 Mbps Biznet dengan ping rendah dan stabil untuk game kompetitif." },
              { icon: "🎧", title: "Gaming Gear Pro", description: "Dilengkapi keyboard mekanikal tactile, gaming mouse high DPI, serta headset surround sound." },
              { icon: "🪑", title: "Kursi Ergonomis", description: "Kursi gaming profesional dengan peningkat kenyamanan untuk marathon gaming berjam-jam." },
              { icon: "🍕", title: "Snack & Food Corner", description: "Menyediakan pilihan makanan instant, snack, serta minuman dingin langsung di tempat." },
              { icon: "🏆", title: "Event & Turnamen", description: "Kompetisi game berkala dengan prizepool menarik bagi komunitas gamer lokal." }
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] hover:border-cyan-500/30 rounded-3xl p-8 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.15)] hover:bg-white/[0.04]"
              >
                <div className="text-4xl mb-6 p-4 w-fit rounded-2xl bg-white/[0.03] border border-white/10 group-hover:scale-110 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/30 transition-all duration-500 ease-out">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-300 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed group-hover:text-neutral-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 px-4 bg-gradient-to-b from-transparent via-[#030918] to-transparent border-y border-white/[0.02] relative">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">PILIHAN HEMAT</h2>
              <p className="text-4xl md:text-5xl font-black tracking-tight text-white">
                Paket Harga Rental
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
              {[
                { name: "Reguler", price: "10K", hasAsterisk: false, duration: "/jam", badge: "Non-Member", features: ["PC High Spec RTX", "Internet High Speed", "Akses Semua Game", "Standar Gear"], popular: false },
                { name: "Member VIP", price: "8K", hasAsterisk: false, duration: "/jam", badge: "Best Value", features: ["Harga Lebih Murah", "PC High Spec RTX", "Internet High Speed", "Biaya Pendaftaran 3K (1x)", "Bonus Sesi Bermain"], popular: true },
                { name: "Happy Hours", price: "20K", hasAsterisk: true, duration: "/paket", badge: "Hemat Waktu", features: ["Paket Jam Lebih Panjang", "Bebas Pilih Waktu", "Sewa Game Gratis", "Prioritas Tempat"], popular: false }
              ].map((plan, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col rounded-3xl p-8 lg:p-10 transition-all duration-500 ease-out hover:-translate-y-2 ${
                    plan.popular
                      ? 'bg-gradient-to-b from-[#0221d1]/20 via-[#010914] to-[#010914] border border-[#0221d1]/50 shadow-[0_0_40px_rgba(2,33,209,0.2)] hover:shadow-[0_0_60px_rgba(2,33,209,0.4)] transform md:-translate-y-4'
                      : 'bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] hover:border-white/10 hover:bg-white/[0.04]'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-cyan-400 to-[#0221d1] text-white text-[11px] font-black uppercase tracking-widest px-5 py-1.5 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] border border-cyan-300/30">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-neutral-300 mb-2">{plan.name}</h3>
                    <div className="flex items-end gap-1">
                      <span className={`text-5xl font-black ${plan.popular ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-200' : 'text-white'}`}>
                        {plan.price}
                        {plan.hasAsterisk && (
                          <sup className="text-cyan-500 text-2xl font-bold ml-1">*</sup>
                        )}
                      </span>
                      <span className="text-sm text-neutral-500 font-medium mb-1.5">{plan.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-1">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-neutral-300 gap-3 group">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-cyan-500/10 flex items-center justify-center shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                          <svg className="w-3 h-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="https://discord.gg/58kmgW4sW8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 rounded-2xl font-bold text-sm text-center transition-all duration-300 ease-out block ${
                      plan.popular
                        ? 'bg-[#0221d1] hover:bg-blue-600 text-white shadow-[0_10px_20px_-10px_rgba(2,33,209,0.8)]'
                        : 'bg-white/[0.05] hover:bg-white/10 text-white border border-white/10'
                    }`}
                  >
                    Pesan Sekarang
                  </a>
                </div>
              ))}
            </div>

            {/* Tombol Diperbesar & Dipercantik */}
            <div className="mt-16 text-center">
              <button
                onClick={() => router.push('/pricing')}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-400 text-base font-bold text-cyan-300 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.15)] hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] hover:-translate-y-1 group"
              >
                <span>Lihat Rincian Seluruh Paket</span>
                <div className="w-8 h-8 rounded-xl bg-cyan-400/20 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-black transition-all duration-300">
                  <svg className="w-4 h-4 text-cyan-300 group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Contact / Locations Section */}
        <section id="contact" className="py-24 px-4 max-w-7xl mx-auto">
          <div className="bg-white/[0.02] backdrop-blur-3xl border border-white/[0.05] rounded-[2rem] p-6 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <div className="relative z-10 space-y-12">
              
              {/* Header */}
              <div className="text-center max-w-2xl mx-auto">
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-4 py-1.5 rounded-full border border-cyan-500/20 drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]">
                  OUR LOCATIONS
                </span>
                <h2 className="text-4xl sm:text-5xl font-black text-white mt-5">
                  Lokasi Sky Moon Net
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base mt-4 leading-relaxed">
                  Kunjungi arena terdekat di kotamu untuk menikmati fasilitas gaming premium.
                </p>
              </div>

              {/* Grid 2 Cabang Lokasi */}
              <div className="grid md:grid-cols-2 gap-6 lg:gap-8 text-left">
                
                {/* Cabang 1 */}
                <div
                  onClick={handleGoToLocation}
                  className="p-5 sm:p-6 rounded-3xl bg-black/40 border border-white/[0.05] hover:border-[#0221d1]/50 transition-all duration-500 ease-out cursor-pointer group flex flex-col justify-between hover:shadow-[0_15px_40px_-15px_rgba(2,33,209,0.3)] hover:-translate-y-1.5"
                >
                  <div>
                    <div className="relative w-full aspect-[5/3] rounded-2xl overflow-hidden mb-6 border border-white/5 bg-neutral-900">
                      <div className="absolute inset-0 bg-[#0221d1]/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <img
                        src="/a.png"
                        alt="Sky Moon Net Lelateng"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0221d1] bg-[#0221d1]/10 px-3 py-1 rounded-md border border-[#0221d1]/20">
                        SKY MOON NET
                      </span>
                      <span className="text-xs text-neutral-500 font-medium bg-white/5 px-2.5 py-1 rounded-md">Cabang 1</span>
                    </div>

                    <h3 className="font-bold text-2xl text-white group-hover:text-cyan-300 transition-colors duration-300">
                      Lelateng
                    </h3>
                    <p className="text-sm text-neutral-400 mt-2 leading-relaxed flex items-start gap-2">
                      <svg className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      Lelateng, Kab. Jembrana, Bali
                    </p>
                  </div>

                  <div className="text-xs text-cyan-400 font-bold mt-8 pt-5 border-t border-white/[0.05] flex items-center justify-between group-hover:text-cyan-300 transition-colors">
                    <span>Lihat Peta & Rute</span>
                    <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:translate-x-2 transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Cabang 2 */}
                <div
                  onClick={handleGoToLocation}
                  className="p-5 sm:p-6 rounded-3xl bg-black/40 border border-white/[0.05] hover:border-cyan-500/50 transition-all duration-500 ease-out cursor-pointer group flex flex-col justify-between hover:shadow-[0_15px_40px_-15px_rgba(34,211,238,0.2)] hover:-translate-y-1.5"
                >
                  <div>
                    <div className="relative w-full aspect-[5/3] rounded-2xl overflow-hidden mb-6 border border-white/5 bg-neutral-900">
                      <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <img
                        src="/sector_B.png"
                        alt="Sky Moon Net Sector B"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-md border border-cyan-500/20">
                        SKY MOON NET SECTOR B
                      </span>
                      <span className="text-xs text-neutral-500 font-medium bg-white/5 px-2.5 py-1 rounded-md">Cabang 2</span>
                    </div>

                    <h3 className="font-bold text-2xl text-white group-hover:text-cyan-300 transition-colors duration-300">
                      Jl. Pulau Bintan
                    </h3>
                    <p className="text-sm text-neutral-400 mt-2 leading-relaxed flex items-start gap-2">
                      <svg className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      Jl. Pulau Bintan No. 4, Kab. Jembrana, Bali
                    </p>
                  </div>

                  <div className="text-xs text-cyan-400 font-bold mt-8 pt-5 border-t border-white/[0.05] flex items-center justify-between group-hover:text-cyan-300 transition-colors">
                    <span>Lihat Peta & Rute</span>
                    <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:translate-x-2 transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>

              </div>

              {/* Hours / Status Footer */}
              <div className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
                <span className="text-neutral-400 text-xs sm:text-sm font-medium">Jam Operasional Kedua Cabang:</span>
                <div className="px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold rounded-full text-xs flex items-center gap-2.5 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Buka 24 Jam Setiap Hari
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Footer Modern & Esports Menu Hub */}
        <footer className="border-t border-white/[0.08] bg-[#02050a] pt-16 pb-12 px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* Top Grid: Branding + Sitemap Navigation */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/[0.05]">
              
              {/* Col 1 & 2: Branding & Gaming Quote */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0221d1] to-cyan-400 p-[1px]">
                    <div className="w-full h-full bg-[#010914] rounded-[11px] flex items-center justify-center p-1.5">
                      <img src="/LOGO2.png" alt="Sky Moon Net" className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <span className="font-bold text-xl tracking-wider text-white">
                    Sky Moon <span className="text-cyan-400">Net</span>
                  </span>
                </div>
                
                <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
                  Pusat rental PC Gaming & Esports Arena nomor #1 di Jembrana, Bali. Menghadirkan performa maksimal untuk jiwa kompetitifmu.
                </p>

                {/* Gaming Tagline */}
                <div className="pt-2">
                  <p className="text-xs italic text-cyan-400/80 font-medium tracking-wide">
                    "Play Hard, Victory Waiting. No Lag, Pure Skill."
                  </p>
                </div>
              </div>

              {/* Col 3: Navigasi Menu */}
              <div>
                <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 text-cyan-400">
                  Navigasi
                </h4>
                <ul className="space-y-2.5 text-xs text-neutral-400 font-medium">
                  <li>
                    <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')} className="hover:text-cyan-300 transition-colors">
                      Beranda
                    </a>
                  </li>
                  <li>
                    <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="hover:text-cyan-300 transition-colors">
                      Fasilitas Premium
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" onClick={(e) => handleNavClick(e, 'pricing')} className="hover:text-cyan-300 transition-colors">
                      Paket Harga
                    </a>
                  </li>
                  <li>
                    <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="hover:text-cyan-300 transition-colors">
                      Lokasi Cabang
                    </a>
                  </li>
                </ul>
              </div>

              {/* Col 4: Layanan & Fitur */}
              <div>
                <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 text-cyan-400">
                  Layanan & Zone
                </h4>
                <ul className="space-y-2.5 text-xs text-neutral-400 font-medium">
                  <li><span className="hover:text-neutral-300 cursor-default">PC Esports Spec</span></li>
                  <li><span className="hover:text-neutral-300 cursor-default">Gaming Area</span></li>
                  <li><span className="hover:text-neutral-300 cursor-default">Member Special Rates</span></li>
                  <li><span className="hover:text-neutral-300 cursor-default">Snack & Refreshments</span></li>
                </ul>
              </div>

              {/* Col 5: Lokasi & Komunitas */}
              <div>
                <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 text-cyan-400">
                  Komunitas
                </h4>
                <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                  Gabung Discord kami untuk booking tempat, info turnamen, dan kawan mabar!
                </p>
                <a
                  href="https://discord.gg/58kmgW4sW8"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5865F2]/20 hover:bg-[#5865F2] border border-[#5865F2]/40 text-[#5865F2] hover:text-white text-xs font-bold transition-all duration-300"
                >
                  <span>Join Discord Community</span>
                </a>
              </div>

            </div>

            {/* Bottom Bar: Copyright, Socials, & Subtle Dev Credit */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
              
              {/* Copyright */}
              <p className="font-medium">
                © 2026 <span className="text-neutral-300 font-semibold">Sky Moon Net</span>. Level Up Your Game.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <a 
                  href="https://www.instagram.com/skymoon_net/?hl=id" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center hover:-translate-y-1 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all duration-300 group"
                  title="Instagram"
                >
                  <img src="https://cdn-icons-png.flaticon.com/512/174/174855.png" alt="Instagram" className="w-4 h-4 object-contain group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="https://www.tiktok.com/@skymoon_nett" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 group"
                  title="TikTok"
                >
                  <img src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png" alt="TikTok" className="w-4 h-4 object-contain group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="https://discord.gg/58kmgW4sW8" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all duration-300 group"
                  title="Discord"
                >
                  <img src="https://cdn-icons-png.flaticon.com/512/5968/5968756.png" alt="Discord" className="w-4 h-4 object-contain group-hover:scale-110 transition-transform" />
                </a>
              </div>

              {/* Developer Watermark / Credit */}
              <div className="text-neutral-600 text-[11px] font-medium">
                Crafted with ❤️ for Gamers
              </div>

            </div>

          </div>
        </footer>

      </div>
    </div>
  );
}
