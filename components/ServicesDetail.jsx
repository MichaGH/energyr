export default function ServicesDetail() {
    return (
        <section className="w-full py-8 px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Automatizácia a regulácia */}
                <div className="bg-white pb-6 rounded-2xl">
                    <h3 className="text-4xl font-semibold text-blue-700 text-center mb-4">
                        Automatizácia a regulácia
                    </h3>

                    <p className="text-gray-800 mb-3">
                        Komplexné dodávky automatizácie priemyselných liniek vrátane projektu, dodávky,
                        montáže a oživenia zariadení a riadiacich systémov. Poskytujeme záručný a pozáručný servis.
                    </p>

                    <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-3">
                        <li>Dodávka a oživenie technického zariadenia</li>
                        <li>Dodávka a naprogramovanie riadiaceho systému</li>
                        <li>Oživenie programu s technickým zariadením</li>
                        <li>Elektroinštalácie a výroba elektrorozvádzačov</li>
                    </ul>

                    <p className="text-gray-800">
                        Používame SIMATIC, OMRON a vlastné regulátory na báze mikroprocesorov.
                    </p>
                </div>

                {/* Energetické zariadenia */}
                <div className="bg-white pb-6 rounded-2xl">
                    <h3 className="text-4xl font-semibold text-blue-700 text-center mb-4">
                        Energetické zariadenia
                    </h3>

                    <p className="text-gray-800 mb-3">
                        Komplexné dodávky energetických zariadení vrátane projektovania, realizácie,
                        naprogramovania, oživenia a skúšok. Poskytujeme záručný a pozáručný servis.
                    </p>

                    <ul className="list-disc pl-6 text-gray-800 space-y-1 mb-3">
                        <li>Kotolne a výmenníkové stanice</li>
                        <li>Netradičné zdroje tepla a spaľovanie biomasy</li>
                        <li>Vykurovacie systémy</li>
                        <li>Zdravotechnické inštalácie</li>
                    </ul>

                    <p className="text-gray-800">
                        Pôsobíme predovšetkým v oblasti priemyselných a technologických zariadení.
                    </p>
                </div>

            </div>
        </section>
    );
}
