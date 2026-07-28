"use client";

import Link from "next/link";

function LogoImage({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <div className="group relative">
      {/* Lingkaran dekoratif luar — efek glow halus */}
      <div className="absolute -inset-2 bg-white/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-white to-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-md hover:shadow-2xl transition-all duration-400 overflow-hidden ring-2 ring-white/90 hover:ring-white group-hover:scale-110 group-hover:-translate-y-0.5">
        <img
          src={src}
          alt={alt}
          className="w-[46px] h-[46px] md:w-[56px] md:h-[56px] object-contain transition-all duration-400 group-hover:scale-125 drop-shadow-sm"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = `<span class="text-primary-800 text-[9px] font-semibold">${label}</span>`;
            }
          }}
        />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      {/* Overlay tipis untuk keterbacaan teks */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      <main className="flex flex-col items-center gap-5 px-4 text-center">
        <div className="flex gap-4 items-center justify-center flex-wrap">
          <LogoImage src="/logo-bpk-ri.png" alt="Logo BPK RI" label="BPK RI" />
          <LogoImage src="/logo-incosai.png" alt="Logo INCOSAI" label="INCOSAI" />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight drop-shadow-md">
          Gema Akuntabilitas
        </h1>

        <p className="max-w-md text-base md:text-lg text-primary-100 leading-relaxed">
          Uji pemahaman Anda seputar akuntabilitas dalam konteks BPK RI,
          INTOSAI, dan INCOSAI.
        </p>

        <Link
          href="/materi"
          className="mt-2 inline-flex h-11 w-52 items-center justify-center rounded-full bg-white px-6 text-primary-700 font-semibold text-base transition-all duration-200 hover:bg-primary-50 hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-800"
        >
          Mulai
        </Link>
      </main>
    </div>
  );
}