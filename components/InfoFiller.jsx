import { ShieldCheck, Globe, Headphones } from "lucide-react";

export default function InfoFiller() {
    return (
        <section className="w-full bg-white text-center px-4 py-8">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-4xl font-bold text-blue-700 mb-4">
                    Sme Vašim partnerom v priemysle a energetike
                </h2>
                <p className="max-w-3xl mx-auto text-gray-700 mb-10">
                    Viac ako 20 rokov realizujeme automatizáciu, riadiace systémy,
                    energetické zariadenia a elektroinštalácie v rôznych krajinách Európy.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mx-auto">
                    {/* Card 1 */}
                    <div className="p-6 border border-slate-200 border-b-2 border-b-blue-700 bg-slate-50/80 rounded-2xl shadow-xl flex flex-col items-center">
                        <ShieldCheck className="w-10 h-10 text-blue-700 mb-3" />
                        <p className="text-lg font-bold text-blue-700">20+ rokov skúseností</p>
                        <p className="text-gray-800 text-sm">Overené riešenia pre priemysel</p>
                    </div>

                    {/* Card 2 */}
                    <div className="p-6 border border-slate-200 border-b-2 border-b-blue-700 bg-slate-50/80 rounded-2xl shadow-xl flex flex-col items-center">
                        <Globe className="w-10 h-10 text-blue-700 mb-3" />
                        <p className="text-lg font-bold text-blue-700">Európske projekty</p>
                        <p className="text-gray-800 text-sm">Realizácie v 8+ krajinách</p>
                    </div>

                    {/* Card 3 */}
                    <div className="p-6 border border-slate-200 border-b-2 border-b-blue-700 bg-slate-50/80 rounded-2xl shadow-xl flex flex-col items-center">
                        <Headphones className="w-10 h-10 text-blue-700 mb-3" />
                        <p className="text-lg font-bold text-blue-700">Servis 24/7</p>
                        <p className="text-gray-800 text-sm">Rýchla reakcia a podpora</p>
                    </div>
                </div>
            </div>
        </section >
    )
}