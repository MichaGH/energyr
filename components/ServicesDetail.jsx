"use client";

import Image from "next/image";

export default function ServicesDetail() {
  return (
    <section className="w-full bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl space-y-12">

        {/* --- BLOCK 1 --- Automatizácia --- */}
        <div className="flex flex-col overflow-hidden rounded-2xl shadow-md lg:flex-row bg-slate-900">
          {/* Image */}
          <div className="relative h-56 w-full lg:w-1/2 md:h-64 lg:h-auto">
            <Image
              src="/images/factory1.png"
              alt="Automatizácia priemyselných liniek"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="flex flex-1 flex-col justify-center p-6 md:p-10 text-white">
            <h3 className="text-3xl font-semibold md:text-4xl text-blue-400">
              Automatizácia a regulácia
            </h3>

            <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
              Komplexné dodávky automatizácie priemyselných liniek vrátane
              projektu, dodávky, montáže a&nbsp;oživenia zariadení a riadiacich
              systémov. Poskytujeme záručný aj pozáručný servis.
            </p>

            <ul className="mt-5 space-y-2 text-base leading-relaxed text-white/90 md:text-lg">
              {[
                "Dodávka a oživenie technického zariadenia",
                "Programovanie riadiacich systémov",
                "Oživenie programu s technológiou",
                "Elektroinštalácie a výroba rozvádzačov",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[9px] h-[6px] w-[6px] rounded-full bg-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm text-white/80 md:text-base">
              Používame SIMATIC, OMRON a vlastné mikroprocesorové regulátory.
            </p>
          </div>
        </div>

        {/* --- BLOCK 2 --- Energetika --- */}
        <div className="flex flex-col overflow-hidden rounded-2xl shadow-md lg:flex-row-reverse bg-slate-900">
          {/* Image */}
          <div className="relative h-56 w-full lg:w-1/2 md:h-64 lg:h-auto">
            <Image
              src="/images/factory2.png"
              alt="Energetické zariadenia"
              fill
              className="object-cover"
            />
          </div>

          {/* Text */}
          <div className="flex flex-1 flex-col justify-center p-6 md:p-10 text-white">
            <h3 className="text-3xl font-semibold md:text-4xl text-blue-400">
              Energetické zariadenia
            </h3>

            <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
              Dodávky energetických a vykurovacích systémov vrátane projektovania,
              realizácie, oživenia a skúšok. Zabezpečujeme spoľahlivú prevádzku
              a dlhodobý servis.
            </p>

            <ul className="mt-5 space-y-2 text-base leading-relaxed text-white/90 md:text-lg">
              {[
                "Kotolne a výmenníkové stanice",
                "Netradičné zdroje tepla a biomasa",
                "Vykurovacie systémy",
                "Zdravotechnické inštalácie",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[9px] h-[6px] w-[6px] rounded-full bg-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-sm text-white/80 md:text-base">
              Špecializujeme sa na priemyselné a technologické prevádzky.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
