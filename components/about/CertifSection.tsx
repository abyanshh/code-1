"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Separator } from "../ui/separator";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

interface Certif {
  id: number;
  title: string;
  image: string;
}

const CertifSection = ({ data }: { data: Certif[] }) => {
  return (
    <div className="container mx-auto mt-24 text-center py-20 px-8">
      <h2 className="text-3xl font-semibold mb-8">Our Certifications</h2>
      <Separator className="mx-auto bg-orange-600 w-20 mb-10" />
      <p className="text-lg text-muted-foreground mb-8">
        Karlin believes in acquiring knowledge and competencies to expand our
        skillset and develop future opportunities so we can grow along with our
        technology partners & customers.
      </p>

      <div className="space-y-10">
        {[0, 1].map((row) => (
          <Carousel
            key={row}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 2500,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="flex items-center py-4">
              {data.slice(row * 3, row * 3 + 3).map((cert) => (
                <CarouselItem
                  key={cert.id}
                  className="md:basis-1/3 basis-1/2  flex flex-col items-center gap-4"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="p-6 bg-card rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      width={150}
                      height={150}
                      className="object-contain mx-auto"
                    />
                    <p className="mt-4 font-medium text-sm text-muted-foreground">
                      {cert.title}
                    </p>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        ))}
      </div>
    </div>
  );
};

export default CertifSection;
