import { ShieldCheck, Globe, Headphones } from "lucide-react";

export default function InfoFiller() {
    return (
        <section className="w-full max-w-6xl mx-auto  bg-white text-center py-8 px-4">
            <h2 className="text-4xl font-bold text-blue-700 mb-4">
                Sme Vašim partnerom v priemysle a energetike
            </h2>
            <p className="max-w-3xl mx-auto text-gray-700 mb-10">
                Viac ako 20 rokov realizujeme automatizáciu, riadiace systémy,
                energetické zariadenia a elektroinštalácie v rôznych krajinách Európy.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mx-auto">
                {/* Card 1 */}
                <div className="p-6 border bg-blue-700 rounded-2xl shadow-xl flex flex-col items-center">
                    <ShieldCheck className="w-10 h-10 text-white mb-3" />
                    <p className="text-lg font-bold text-white">20+ rokov skúseností</p>
                    <p className="text-gray-200 text-sm">Overené riešenia pre priemysel</p>
                </div>

                {/* Card 2 */}
                <div className="p-6 border bg-blue-700 rounded-2xl shadow-xl flex flex-col items-center">
                    <Globe className="w-10 h-10 text-white mb-3" />
                    <p className="text-lg font-bold text-white">Európske projekty</p>
                    <p className="text-gray-200 text-sm">Realizácie v 8+ krajinách</p>
                </div>

                {/* Card 3 */}
                <div className="p-6 border bg-blue-700 rounded-2xl shadow-xl flex flex-col items-center">
                    <Headphones className="w-10 h-10 text-white mb-3" />
                    <p className="text-lg font-bold text-white">Servis 24/7</p>
                    <p className="text-gray-200 text-sm">Rýchla reakcia a podpora</p>
                </div>
            </div>
        </section>
    )
}