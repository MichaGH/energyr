"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-blue-700 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">

        {/* Logo + tagline */}
        <div>
          <h2 className="text-2xl font-bold tracking-wide">ENERGYR</h2>
          <p className="text-blue-100 text-sm mt-2">
            Spoľahlivé elektroinštalácie a energetické riešenia.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Navigácia</h3>
          <ul className="space-y-2 text-blue-100">
            <li><Link href="#services" className="hover:text-white">Naše služby</Link></li>
            <li><Link href="#references" className="hover:text-white">Referencie</Link></li>
            <li><Link href="#gallery" className="hover:text-white">Galéria</Link></li>
            <li><Link href="#contact" className="hover:text-white">Kontakt</Link></li>
          </ul>
        </div>

        {/* Kontakt */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Kontakt</h3>
          <div className="space-y-3 text-blue-100 text-sm">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> info@energy.sk
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> +421 900 000 000
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1" />
              <span>Hlavná 25, 040 01 Košice<br />Slovensko</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="text-center text-blue-200 text-xs mt-10 border-t border-blue-600 pt-4">
        © {new Date().getFullYear()} ENERGYR – Všetky práva vyhradené.
      </div>
    </footer>
  );
}
