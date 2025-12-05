import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import InfoFiller from "@/components/InfoFiller";
import Navbar from "@/components/UI/NavBar";
import References from "@/components/References";
import ServicesDetail from "@/components/ServicesDetail";
import ServicesOverview from "@/components/ServicesOverview";
import SpacerLineLong from "@/components/UI/SpacerLineLong";
import Contact from "@/components/contact";

export default function Home() {
  const images = [
    "/Energyr/ALLzozadu.jpg",
    "/Energyr/DSC00198.jpg",
    "/Energyr/IMG_0012.jpg",
    "/Energyr/IMG_0338.jpg",
    "/Energyr/img0031big.jpg",
    "/Energyr/img0065big.jpg",
    "/Energyr/img0075big.jpg",
    "/Energyr/img0124big.jpg",
    "/Energyr/img0203big.jpg",
    "/Energyr/img0219big.jpg",
    "/Energyr/img0222big.jpg",
    "/Energyr/img0329big.jpg",
    "/Energyr/img0343big.jpg",
    "/Energyr/Odparka1big.jpg",
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Hero />
      {/* Divider s jemným gradientom */}
      <div className="w-full h-12 bg-linear-to-b from-gray-300 to-white"></div>
      <ServicesOverview />
      <SpacerLineLong />

      <InfoFiller />
      <SpacerLineLong />

      <ServicesDetail />
      <References />

      <SpacerLineLong />
      <Contact />

      <Gallery images={images} />
    </main>
  );
}
