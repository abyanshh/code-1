"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Item {
  id: number;
  image: string;
};

export function CarouselPage({ data } : { data: Item[] }) {
  const plugin = React.useRef(
    Autoplay({
      delay: 4000,
      stopOnInteraction: true,
    })
  );

  return (
    <div className="w-full flex justify-center">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[plugin.current]}
        className="w-full max-w-5xl"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {data?.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-1/3 md:basis-1/5 pl-2 md:pl-4"
            >
              <Card className="border-0 shadow-none bg-transparent">
                <CardContent className="flex items-center justify-center p-2 md:p-3 aspect-square bg-white rounded-md">
                  <Image
                    src={item.image}
                    alt={`Brand ${item.id}`}
                    width={120}
                    height={120}
                    className="object-contain w-16 h-16 md:w-24 md:h-24"
                  />
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-0 md:-left-8 scale-90" />
        <CarouselNext className="right-0 md:-right-8 scale-90" />
      </Carousel>
    </div>
  );
}
