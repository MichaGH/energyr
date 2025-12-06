"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-blue-700">
      <div className="max-w-6xl mx-auto py-4 px-4 flex items-center justify-between">
        {/* Logo / názov firmy */}
        <Link href="/" className="text-4xl font-extrabold text-white">
          ENERGYR
        </Link>

        {/* Hlavné odkazy */}
        <div className="flex gap-6 text-lg">
          <Link href="/" className="text-gray-200 hover:text-white">
            Úvod
          </Link>

          <Link href="/referencie" className="text-gray-200 hover:text-white">
            Referencie
          </Link>

          <Link href="/kontakt" className="text-gray-200 hover:text-white">
            Kontakt
          </Link>
        </div>
      </div>
    </nav>
  );
}
