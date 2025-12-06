"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      {/* Background image */}
      <div className="absolute inset-0"> {/* src="/Energyr/img0031big.jpg" */}
        <Image
          src="/Energyr/img0031big.jpg"
          alt="Elektroinštalácie a energetické riešenia"
          fill
          priority
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle dark overlay for readability */}
        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[70vh] max-w-6xl items-center px-4 py-16 lg:px-6 lg:py-24">
        <div className="max-w-xl text-white">
          {/* Small label */}
          <p className="text-sm font-medium tracking-[0.16em] uppercase text-blue-300">
            Elektroinštalácie · Servis · Revízie
          </p>

          {/* Main heading */}
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Spoľahlivé elektroinštalácie pre domy, bytové domy a firmy
          </h1>

          {/* Lead paragraph */}
          <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
            Realizujeme nové elektroinštalácie, modernizácie rozvodov, priemyselnú
            automatizáciu a&nbsp;revízie. Jednoducho, prehľadne a&nbsp;bez zbytočných
            komplikácií – od prvého kontaktu až po odovzdanie.
          </p>


          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#sluzby"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Pozrieť služby
            </a>

            <a
              href="#kontakt"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-7 py-3 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Kontakt 
            </a>
          </div>

         
        </div>
      </div>
    </section>
  );
}
