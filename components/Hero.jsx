"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-linear-to-br from-blue-700 via-blue-500 to-blue-300">
      {/* MOBILE: background image */}
      <div className="absolute inset-0 lg:hidden">
        <Image
          src="/Energyr/img0031big.jpg"
          alt="Elektroinštalácie a energetické riešenia"
          fill
          priority
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* DESKTOP: 2-column layout */}
      <div className="relative mx-auto max-w-6xl px-4 py-16 lg:py-24 lg:px-6">
        <div className="grid lg:grid-cols-2 items-center gap-10">

          {/* LEFT – text */}
          <div className="relative text-white max-w-xl">
            <p className="text-sm font-regular tracking-[0.16em] uppercase text-gray-200">
              Elektroinštalácie · Servis · Revízie
            </p>

            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Spoľahlivé elektroinštalácie pre domy, bytové domy a firmy
            </h1>

            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Realizujeme nové elektroinštalácie, modernizácie rozvodov,
              priemyselnú automatizáciu a&nbsp;revízie. Jednoducho, prehľadne
              a&nbsp;bez zbytočných komplikácií – od prvého kontaktu až po odovzdanie.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#sluzby"
                className="inline-flex items-center justify-center rounded-full bg-blue-700 px-7 py-3 text-sm font-medium text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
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

          {/* RIGHT – desktop image */}
          <div className="hidden lg:block relative h-[400px] w-full rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/Energyr/img0031big.jpg"
              alt="Elektroinštalácie a energetické riešenia"
              fill
              className="object-cover object-center"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
