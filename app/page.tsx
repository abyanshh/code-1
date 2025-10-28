import { CarouselPage } from "@/components/home/CarouselPage";
import HeroSection from "@/components/home/HeroSection";
import MappingSection from "@/components/home/MappingSection";
import NewsSection from "@/components/home/NewsSection";
import ServiceSection from "@/components/home/ServiceSection";

const data = [
  { id: 1, image: "/assets/industries/lenovo.png" },
  { id: 2, image: "/assets/industries/microsoft.png" },
  { id: 3, image: "/assets/industries/fortinet.png" },
  { id: 4, image: "/assets/industries/acer.png" },
  { id: 5, image: "/assets/industries/lenovo.png" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <section className="py-20 px-8 mt-10 ">
        <div className="flex flex-col justify-center mb-8">
          <h2 className="text-4xl text-center font-semibold mb-8">
            We're Partnering with Industry Leaders
          </h2>
          <CarouselPage data = {data} />
        </div>
      </section>
      <MappingSection />
      <ServiceSection />
      <NewsSection />
    </div>
  );
}
