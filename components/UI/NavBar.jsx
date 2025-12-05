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
        {/* <div className="flex gap-6 text-lg">
          <Link href="/" className="text-gray-800 hover:text-blue-700">
            Domov
          </Link>

          <Link href="#sluzby" className="text-gray-800 hover:text-blue-700">
            Služby
          </Link>

          <Link href="#o-nas" className="text-gray-800 hover:text-blue-700">
            O nás
          </Link>

          <Link href="#kontakt" className="text-gray-800 hover:text-blue-700">
            Kontakt
          </Link>
        </div> */}
      </div>
    </nav>
  );
}
