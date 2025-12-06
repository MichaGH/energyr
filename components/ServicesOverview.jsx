import SpacerLine from "./UI/SpacerLine";

export default function ServicesSection() {
  return (
    <section className="w-full bg-white px-4 my-8 ">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-blue-700 md:text-5xl">
            Naše služby
          </h2>

          <p className="mt-4 text-base text-slate-700 md:text-lg">
            Kompletné elektroinštalácie a&nbsp;automatizácia – od návrhu až po
            dlhodobý servis.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {/* Card 1 */}
          <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm">

            <h3 className="mt-2 text-xl font-semibold text-slate-900">
              Automatizácia &amp; regulácia
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-800 md:text-base">
              Riadenie technologických procesov a&nbsp;energetických zariadení
              v&nbsp;priemysle aj budovách.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-800 md:text-base">
              {[
                "Automatizácia výrobných liniek a strojov",
                "Meranie a regulácia (MaR)",
                "Energetické zariadenia a rozvody",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-[5px] w-[5px] flex-shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2 */}
          <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm">

            <h3 className="mt-2 text-xl font-semibold text-slate-900">
              Projektovanie &amp; realizácia
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-800 md:text-base">
              Zabezpečíme celý proces – od návrhu riešenia až po jeho spustenie
              do prevádzky.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-800 md:text-base">
              {[
                "Projektovanie elektro a MaR",
                "Dodávka a montáž zariadení",
                "Programovanie riadiacich systémov",
                "SIMATIC a OMRON systémy",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-[5px] w-[5px] flex-shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3 */}
          <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm">

            <h3 className="mt-2 text-xl font-semibold text-slate-900">
              Zákazkové riešenia
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-800 md:text-base">
              Riešenia prispôsobené konkrétnej technológii, prevádzke a&nbsp;podmienkam
              zákazníka.
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-800 md:text-base">
              {[
                "Technologické linky a stroje (chemický a potravinársky priemysel)",
                "Kotolne a výmenníkové stanice",
                "Netradičné zdroje tepla (biomasa)",
                "Vykurovacie systémy budov",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-[5px] w-[5px] flex-shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
