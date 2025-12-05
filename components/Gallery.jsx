import Image from "next/image";
import SpacerLine from "./UI/SpacerLine";

const Gallery = ({ images }) => {
  return (
    <section className="w-full p-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-blue-700 text-center">Galéria</h2>
        <SpacerLine/>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          {images.map((src, index) => (
            <div
              key={index}
              className="w-full overflow-hidden rounded-lg border border-gray-200"
            >
              <Image
                src={src}
                alt={`galeria-${index}`}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
