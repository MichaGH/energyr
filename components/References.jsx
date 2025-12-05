"use client";
import SpacerLine from "./UI/SpacerLine";

const automationReferences = [
    { year: "2010", location: "SR - ČOV Kokšov", project: "Hrablice jemného predčistenia - Emerson" },
    { year: "2009", location: "SR - ČOV Kokšov", project: "Práčka zhrabkov - Emerson" },
    { year: "2009", location: "ČR - Fabio produkt", project: "Bielenie oleja - Omron" },
    { year: "2008", location: "Rumunsko - IRS", project: "Samovykladací vlak - Siemens Siplus" },
    { year: "2007", location: "SR - Slovnaft", project: "Čistenie glykolu - Omron" },
    { year: "2007", location: "Rumunsko - IRS", project: "Samovykladací vlak - Siemens Siplus" },
    { year: "2006 - 2007", location: "Španielsko - Biocast", project: "Linka na Biodiesel - Siemens Simatic" },
    { year: "2006 - 2007", location: "Litva - Rapsoila", project: "Linka na Biodiesel - Omron" },
    { year: "2006 - 2007", location: "Litva - Rapsoila", project: "Kyslá esterifikácia - Omron" },
    { year: "2006 - 2007", location: "Litva - Rapsoila", project: "Regenerácia metanolu II. - Omron" },
    { year: "2006 - 2007", location: "Litva - Rapsoila", project: "Energetické využitie Glycerolu (90%) - Omron" },
    { year: "2006", location: "Rumunsko - IRS", project: "Samovykladací vlak - Siemens Siplus" },
    { year: "2005 - 2006", location: "Bulharsko - NORA AD", project: "Linka na Biodiesel - Siemens Simatic" },
    { year: "2005", location: "ČR - Fabio produkt", project: "Fyzikálna rafinácia oleja - Omron" },
    { year: "2002 - 2003", location: "Litva - Rapsoila", project: "Linka na Biodiesel - Omron" },
    { year: "2002 - 2003", location: "ČR - Pardubice", project: "Linka na Biodiesel - Omron" },
];

const energyReferences = [
    { year: "2007", location: "NZS Martin", project: "Chladiace okruhy, chladiace veže, zásobníky chl. vody" },
    { year: "2007", location: "Slovnaft Bratislava", project: "Rozvody pary a kondenzátu" },
    { year: "2007", location: "Slovnaft Bratislava", project: "Výmenníky tepla technológia" },
    { year: "2007", location: "ZŠ a MŠ A.Bernoláka Martin", project: "Rozšírenie výmenníkovej stanice, vykurovanie škôlky" },
    { year: "2007", location: "ZTS Námestovo", project: "Spätné získavanie tepla z kompresorov" },
    { year: "2007", location: "ECCO Martin", project: "Spätné získavanie tepla z kompresorov" },
    { year: "2006 - 2007", location: "Bulharsko", project: "Parná kotolňa na spaľovanie biomasy" },
    { year: "2006 - 2007", location: "Bulharsko", project: "Parná turbína na výrobu el. energie s vyvedením výkonu" },
    { year: "2006 - 2007", location: "Machintec Martin", project: "Rekonštrukcia parného hospodárstva" },
    { year: "2006 - 2007", location: "Litva - Rapsoila", project: "Parné rozvody linka na Biodiesel" },
    { year: "2006", location: "Litva - Rapsoila", project: "Výmenníky tepla technológia" },
    { year: "2006", location: "Španielsko", project: "Parné rozvody linka na Biodiesel" },
    { year: "2006", location: "Španielsko", project: "Výmenníky tepla technológia" },
    { year: "2006", location: "Úrad práce Martin", project: "Výmenníková stanica, termostatizácia a vyregulovanie ÚK" },
    { year: "2006", location: "Kino Moskva", project: "Termostatizácia a vyregulovanie ÚK" },
    { year: "2006", location: "Biorafinéria Sučany", project: "Plynová kotolňa, vykurovanie AB budovy a výrobnej haly" },
    { year: "2006", location: "Duropack Martin", project: "Rozvody úžitkovej vody" },
    { year: "2006", location: "Biotika Martin", project: "Spätné získavanie tepla z kompresorov" },
    { year: "2005 - 2006", location: "Bulharsko", project: "Parné rozvody linka na Biodiesel" },
    { year: "2005 - 2006", location: "Bulharsko", project: "Výmenníky tepla technológia" },
    { year: "2005", location: "ZŠ a MŠ A.Bernoláka Martin", project: "Výmenníková stanica, termostatizácia a vyregulovanie ÚK" },
    { year: "2005", location: "Forum Components Martin", project: "Rozvody stlačeného vzduchu a požiarnej vody" },
    { year: "2005", location: "Volkswagen Martin", project: "Spätné získavanie tepla z kompresorov" },
    { year: "2005", location: "Aluprint Vrútky", project: "Rozvody stlačeného vzduchu" },
];

export default function ReferencesByType() {
    const renderTable = (refs) => (
        <div className="hidden md:block">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-gray-300">
                        <th className="py-2 px-4 text-gray-800 font-semibold">Rok</th>
                        <th className="py-2 px-4 text-gray-800 font-semibold">Miesto</th>
                        <th className="py-2 px-4 text-gray-800 font-semibold">Projekt</th>
                    </tr>
                </thead>
                <tbody>
                    {refs.map((ref, idx) => (
                        <tr key={idx} className="border-b border-gray-200">
                            <td className="py-2 px-4 text-gray-700">{ref.year}</td>
                            <td className="py-2 px-4 text-gray-700">{ref.location}</td>
                            <td className="py-2 px-4 text-gray-700">{ref.project}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    const renderCards = (refs) => (
        <div className="md:hidden flex flex-col gap-4">
            {refs.map((ref, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg shadow">
                    <p className="text-gray-700"><strong>Rok:</strong> {ref.year}</p>
                    <p className="text-gray-700"><strong>Miesto:</strong> {ref.location}</p>
                    <p className="text-gray-700"><strong>Projekt:</strong> {ref.project}</p>
                </div>
            ))}
        </div>
    );

    return (
        <section className="w-full py-8 px-4">
            <h2 className="text-4xl font-bold text-blue-700 text-center">
                Referencie:
            </h2>
            <SpacerLine />
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">

                {/* Automatizácia a regulácia */}
                <div>
                    <h3 className="text-2xl font-bold text-gray-600 mb-6 text-center">Automatizácia a regulácia</h3>
                    {renderTable(automationReferences)}
                    {renderCards(automationReferences)}
                </div>

                {/* Energetické zariadenia */}
                <div>
                    <h3 className="text-2xl font-bold text-gray-600 mb-6 text-center">Energetické zariadenia</h3>
                    {renderTable(energyReferences)}
                    {renderCards(energyReferences)}
                </div>

            </div>
        </section>
    );
}
