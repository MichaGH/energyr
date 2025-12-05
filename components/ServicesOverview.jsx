import SpacerLine from "./UI/SpacerLine";

export default function ServicesSection() {
    return (
        <section className="w-full px-4 bg-white py-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-blue-700 text-center">
                    Naše Služby:
                </h2>
                <SpacerLine/>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-8 pt-2">

                    {/* Stĺpec 1 */}
                    <div className="p-4 border bg-zinc-50 border-black rounded-2xl">
                        <h3 className="text-xl font-semibold mb-3 text-blue-700">
                            Hlavné oblasti činnosti
                        </h3>
                        <ul className="list-disc space-y-2 pl-6 text-gray-800">
                            <li>Automatizácia a regulácia</li>
                            <li>Energetické zariadenia</li>
                        </ul>
                    </div>

                    {/* Stĺpec 2 */}
                    <div className="p-4 border bg-zinc-50 border-black rounded-2xl">
                        <h3 className="text-xl font-semibold mb-3 text-blue-700">
                            Čo zabezpečujeme
                        </h3>
                        <ul className="list-disc space-y-2 pl-6 text-gray-800">
                            <li>Projektovanie</li>
                            <li>Dodávka a montáž zariadení</li>
                            <li>Programovanie riadiacich systémov</li>
                            <li>Dodávky do rôznych krajín Európy</li>
                            <li>SIMATIC a OMRON systémy</li>
                        </ul>
                    </div>

                    {/* Stĺpec 3 */}
                    <div className="p-4 border bg-zinc-50 border-black rounded-2xl">
                        <h3 className="text-xl font-semibold mb-3 text-blue-700">
                            Zákazkové riešenia
                        </h3>
                        <ul className="list-disc space-y-2 pl-6 text-gray-800">
                            <li>Technologické linky a stroje (chemický priemysel)</li>
                            <li>Výroba potravín – linky a stroje</li>
                            <li>Kotolne, výmenníkové stanice</li>
                            <li>Netradičné zdroje tepla, biomasa</li>
                            <li>Vykurovacie systémy</li>
                            <li>Elektrické prístroje a stroje</li>
                            <li>Komplexné dodávky MaR a elektroinštalácií</li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    );
}
