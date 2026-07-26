'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BookingPage() {
  const router = useRouter();

  // Data 2 Pilihan Cabang Sky Moon Net lengkap dengan galeri masing-masing
  const locations = [
    {
      name: "Sky Moon Net - Lelateng",
      address: "Lelateng, Kab. Jembrana, Bali",
      lat: -8.360794,
      lng: 114.6162595,
      query: "-8.360794,114.6162595",
      gallery: ["/1.png", "/2.png", "/3.png", "/4.png"],
    },
    {
      name: "Sky Moon Net - Sektor B (Jl. Pulau Bintan)",
      address: "Jl. Pulau Bintan No.4, Dauhwaru, Kec. Negara, Kabupaten Jembrana, Bali 82218",
      lat: -8.355111, 
      lng: 114.625444, 
      query: "Jl. Pulau Bintan No.4, Dauhwaru, Kec. Negara, Kabupaten Jembrana, Bali 82218",
      gallery: ["/b1.jpeg", "/b2.jpeg", "https://placehold.co/800x600/0221d1/ffffff?text=Gallery+2", "https://placehold.co/800x600/0221d1/ffffff?text=Gallery+2"],
    }
  ];

  // State untuk memilih cabang yang aktif (Default Lelateng)
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);

  return (
    <div className="min-h-screen bg-[#050b14] text-white selection:bg-cyan-500/30 selection:text-cyan-100 flex flex-col items-center justify-start relative overflow-hidden font-sans">
      
      {/* Background Glows (Senada dengan Home & Pricing) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#0221d1]/15 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[3000ms]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[4000ms] delay-700" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] mask-image-[radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 relative z-10">

        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-down">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-5 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
            LOCATION
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-cyan-300 via-blue-400 to-[#0221d1] bg-clip-text text-transparent drop-shadow-sm tracking-tight leading-tight">
            Pilih Lokasi Cabang SKY MOON NET 📍
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Silakan pilih cabang terdekat untuk melihat peta lokasi dan rute perjalananmu.
          </p>
        </div>

        {/* Tab Pilihan Cabang (Glassmorphism Tabs) */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 relative z-20">
          {locations.map((loc, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedLocation(loc)}
              className={`px-8 py-3.5 rounded-2xl font-bold text-sm transition-all duration-500 ease-out border backdrop-blur-xl flex items-center gap-2 ${
                selectedLocation.name === loc.name
                  ? 'bg-gradient-to-r from-[#0221d1]/80 to-blue-600/80 border-blue-400/50 text-white shadow-[0_0_20px_rgba(2,33,209,0.4)] scale-105 transform translate-y-[-2px]'
                  : 'bg-white/[0.03] border-white/10 text-neutral-400 hover:text-white hover:bg-white/[0.08] hover:border-white/20 hover:scale-105 transform'
              }`}
            >
              {selectedLocation.name === loc.name && (
                <span className="relative flex h-2.5 w-2.5 mr-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                </span>
              )}
              {loc.name}
            </button>
          ))}
        </div>

        {/* Map Section Wrapper (Glassmorphism Container) */}
        <div className="bg-white/[0.02] backdrop-blur-3xl border border-white/[0.05] rounded-[2rem] p-4 sm:p-6 lg:p-8 shadow-2xl relative overflow-hidden">
          
          {/* Info Lokasi Terpilih */}
          <div className="text-center mb-6 px-4">
            <h2 className="text-2xl font-black text-white tracking-tight">{selectedLocation.name}</h2>
            <p className="text-sm text-cyan-400 font-medium mt-1.5 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {selectedLocation.address}
            </p>
          </div>

          {/* Map Iframe */}
          <div className="relative w-full max-w-5xl mx-auto aspect-[16/9] sm:aspect-[4/3] lg:aspect-[16/9] rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 shadow-[0_15px_40px_-15px_rgba(2,33,209,0.3)] transform transition-all duration-700 hover:scale-[1.01] hover:border-cyan-500/30 animate-fade-in group">
            <div className="absolute inset-0 bg-[#0221d1]/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <iframe
              key={selectedLocation.name}
              title="Lokasi Warnet"
              src={`https://www.google.com/maps?q=${encodeURIComponent(selectedLocation.query)}&z=18&output=embed`}
              className="absolute inset-0 w-full h-full border-0 relative z-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-fade-in-up">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedLocation.query)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-[#0221d1] to-blue-600 hover:from-blue-600 hover:to-[#0221d1] rounded-xl font-bold text-white text-center transition-all duration-500 ease-out hover:-translate-y-1 shadow-[0_10px_30px_-10px_rgba(2,33,209,0.6)] hover:shadow-[0_15px_40px_-10px_rgba(2,33,209,0.8)]"
            >
              Buka Navigasi 🧭
            </a>

            <button
              onClick={() => router.back()}
              className="px-8 py-4 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-md border border-white/10 rounded-xl font-bold text-neutral-200 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/20"
            >
              Kembali
            </button>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mt-24">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-cyan-300 via-blue-400 to-[#0221d1] bg-clip-text text-transparent drop-shadow-sm tracking-tight">
              Suasana dan Fasilitas {selectedLocation.name.includes("Lelateng") ? "Lelateng" : "Sektor B"}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-[#0221d1] mx-auto mt-4 rounded-full opacity-50" />
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {selectedLocation.gallery && selectedLocation.gallery.map((img, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl shadow-lg border border-white/[0.05] bg-neutral-900 transform transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_15px_30px_-10px_rgba(2,33,209,0.4)] hover:border-cyan-500/30 cursor-pointer"
              >
                {/* Overlay Hitam Halus Saat Hover */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                
                <img
                  src={img}
                  alt={`Gallery ${selectedLocation.name} ${idx + 1}`}
                  className="w-full h-40 sm:h-48 object-cover transform transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}