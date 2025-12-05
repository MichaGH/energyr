import SpacerLine from "./UI/SpacerLine";

// components/Contact.tsx
export default function Contact() {
  return (
    <section className="w-full py-8 px-4">
    <div className="max-w-6xl mx-auto p-6 border rounded-2xl shadow-md">
      <h2 className="text-4xl text-blue-700 font-bold mb-4 text-center">Kontaktujte nás</h2>
      <SpacerLine/>

      <div className="grid grid-cols-1 pt-4 px-4 md:grid-cols-2 md:px-12 gap-10 ">
        
        {/* Ľavá strana - kontaktné info */}
        <div className="space-y-4 text-lg">
          <p><span className="font-bold text-blue-700 text-xl">Firma:</span> ENERGYR s.r.o.</p>
          <p><span className="font-bold text-blue-700 text-xl">Adresa:</span> Robotnicka 14/9856,<br/>036 01 MARTIN, SLOVAKIA</p>
          <p><span className="font-bold text-blue-700 text-xl">Telefón:</span> +421 43 422 15 23</p>
          <p><span className="font-bold text-blue-700 text-xl">Mobil:</span> +421 903 804 291</p>
          <p>
            <span className="font-bold text-blue-700 text-xl">Email:</span>{" "}
            <a href="mailto:energyr@energyr.sk" className="text-blue-400 underline">
              energyr@energyr.sk
            </a>
          </p>
        </div>

        {/* Pravá strana - kontaktný formulár */}
        <form className="space-y-4">
          <div>
            <label className="block mb-1 font-bold text-blue-700 text-xl" htmlFor="name">Meno</label>
            <input
              type="text"
              id="name"
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Vaše meno"
            />
          </div>

          <div>
            <label className="block mb-1 font-bold text-blue-700 text-xl" htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Váš email"
            />
          </div>

          <div>
            <label className="block mb-1 font-bold text-blue-700 text-xl" htmlFor="message">Správa</label>
            <textarea
              id="message"
              rows={4}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Vaša správa"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
          >
            Odoslať
          </button>
        </form>

      </div>
    </div>
    </section>
  );
}
