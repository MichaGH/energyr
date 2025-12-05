"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full py-24 px-4 overflow-hidden">
      {/* Pozadie */}
      <Image
        src="/Energyr/img0031big.jpg"
        alt="hero background"
        fill
        priority
        className="object-cover object-center"
      />
      {/* tmavý filter pre čitateľnosť textu */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-6xl px-4 mx-auto text-white">
        <h1 className="text-4xl font-bold leading-tight drop-shadow-lg">
          Spoľahlivé elektroinštalácie a energetické riešenia pre vaše projekty
        </h1>

        <p className="text-lg mt-4 max-w-2xl drop-shadow-lg">
          Poskytujeme kompletné elektroinštalačné služby, priemyselnú automatizáciu,
          revízie a havarijný servis 24/7. Jednoducho, rýchlo a profesionálne.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#sluzby"
            className="px-6 py-3 text-lg font-medium text-white bg-blue-700 rounded-lg shadow-md"
          >
            Naše služby
          </a>

          <a
            href="#kontakt"
            className="px-6 py-3 text-lg font-medium border border-white text-white rounded-lg shadow-md"
          >
            Kontakt
          </a>
        </div>
      </div>
    </section>
  );
}
