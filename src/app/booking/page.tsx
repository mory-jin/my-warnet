'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BookingRedirectPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState<number>(3);
  const discordUrl = 'https://discord.gg/CxDEkExqgP';

  useEffect(() => {
    // Timer hitung mundur sebelum otomatis mengarahkan ke Discord
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          window.location.href = discordUrl;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [discordUrl]);

  return (
    <div className="min-h-screen bg-[#050b14] text-white selection:bg-cyan-500/30 selection:text-cyan-100 flex items-center justify-center relative overflow-hidden font-sans px-4">
      
      {/* Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#0221d1]/15 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[3000ms]" />
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-[#5865F2]/15 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[4000ms] delay-700" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] mask-image-[radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 w-full max-w-lg bg-white/[0.02] backdrop-blur-3xl border border-white/[0.05] rounded-[2.5rem] p-8 sm:p-12 text-center shadow-2xl">
        
        {/* Discord Icon Glow */}
        <div className="relative w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-[#5865F2]/10 border border-[#5865F2]/30 shadow-[0_0_30px_rgba(88,101,242,0.3)]">
          <svg className="w-10 h-10 fill-[#5865F2] animate-bounce" viewBox="0 0 24 24">
            <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.211.375-.444.864-.608 1.249a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.249.077.077 0 00-.079-.037 19.736 19.736 0 00-4.885 1.515.07.07 0 00-.032.027C.533 9.045-.32 13.58.099 18.057a.082.082 0 00.031.056 19.9 19.9 0 006.012 3.03.077.077 0 00.084-.027c.462-.63.873-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.201 13.201 0 01-1.872-.9.077.077 0 01-.008-.127c.126-.095.252-.194.372-.291a.074.074 0 01.077-.01c3.927 1.793 8.18 1.793 12.061 0a.073.073 0 01.078.009c.12.098.246.197.372.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.899.077.077 0 00-.04.107c.36.698.772 1.364 1.225 1.994a.076.076 0 00.084.028 19.86 19.86 0 006.012-3.03.077.077 0 00.032-.055c.5-5.177-.838-9.673-3.548-13.66a.061.061 0 00-.031-.028zM8.02 15.331c-1.183 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.095 2.156 2.418 0 1.334-.955 2.419-2.156 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.095 2.156 2.418 0 1.334-.946 2.419-2.156 2.419z"/>
          </svg>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">
          Mengalihkan ke Discord
        </h1>

        <p className="text-sm text-neutral-400 mb-8 leading-relaxed">
          Sistem sedang menghubungkan kamu ke Official Discord Server <strong className="text-white">Sky Moon Net</strong> untuk booking unit PC & request game...
        </p>

        {/* Action Buttons */}
        <div className="space-y-4">
          <a
            href={discordUrl}
            className="w-full py-4 rounded-xl font-bold text-sm text-white bg-[#5865F2] hover:bg-[#4752C4] transition-all duration-300 ease-out shadow-[0_10px_20px_-5px_rgba(88,101,242,0.6)] hover:shadow-[0_15px_30px_-5px_rgba(88,101,242,0.8)] flex items-center justify-center gap-2"
          >
            <span>Buka Discord Sekarang ({countdown}s)</span>
          </a>

          <button
            type="button"
            onClick={() => router.back()}
            className="w-full py-3.5 rounded-xl font-semibold text-xs text-neutral-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-all duration-300"
          >
            Batal & Kembali
          </button>
        </div>

      </div>
    </div>
  );
}
