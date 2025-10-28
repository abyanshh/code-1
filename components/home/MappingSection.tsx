'use client';

import Image from "next/image";
import { Plus } from "lucide-react";
import SeparatorSection from "./SeparatorSection";
import CountUp from "@/components/CountUp";
import GradientText from "@/components/GradientText";
import { motion } from "framer-motion";

const MappingSection = () => {
  return (
    <>
      <section className="py-20 mt-10">
        <div className="flex flex-col justify-center"
        >
          <SeparatorSection title="Our Coverage" />
          <div className="mt-5">
            <div className="relative h-screen bg-cover bg-center grid items-center justify-center">
              <Image
                src="/assets/map.png"
                alt="hero"
                fill
                className="object-cover min-h-screen"
              />
              <div className="absolute inset-0 bg-black/50"></div>

              <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 2 }} 
              viewport={{ once: true }}
              className="relative container mx-auto px-10 py-8">
                <div className="grid md:grid-cols-4 grid-cols-2 justify-center items-start gap-20">
                  <div className="flex flex-col items-center gap-2">
                    <GradientText
                      colors={[
                        "#FF4500",
                        "#FF7F00",
                        "#FFD700",
                        "#FF8C00",
                        "#FF6347",
                      ]}
                      animationSpeed={3}
                      className="p-2"
                    >
                      <CountUp
                        from={0}
                        to={278}
                        separator=","
                        direction="up"
                        duration={4}
                        className="text-6xl font-bold"
                      />
                    </GradientText>
                    <span className="text-xl font-semibold">
                      Finished Projects
                    </span>
                  </div>
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="flex gap-2 items-center">
                      <GradientText
                        colors={[
                          "#FF4500",
                          "#FF7F00",
                          "#FFD700",
                          "#FF8C00",
                          "#FF6347",
                        ]}
                        animationSpeed={3}
                        className="p-2"
                      >
                        <CountUp
                          from={0}
                          to={500}
                          separator=","
                          direction="up"
                          duration={4}
                          className="text-6xl font-bold"
                        />
                      </GradientText>
                      <Plus className="absolute top-0 right-0 w-10 h-10 stroke-4 text-orange-700" />
                    </div>
                    <span className="text-xl font-semibold">Customers</span>
                  </div>
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="flex gap-2 items-center">
                      <GradientText
                        colors={[
                          "#FF4500",
                          "#FF7F00",
                          "#FFD700",
                          "#FF8C00",
                          "#FF6347",
                        ]}
                        animationSpeed={3}
                        className="p-2"
                      >
                        <CountUp
                          from={0}
                          to={38}
                          separator=","
                          direction="up"
                          duration={4}
                          className="text-6xl font-bold"
                        />
                      </GradientText>
                      <Plus className="absolute top-0 right-4 w-10 h-10 stroke-4 text-orange-700" />
                    </div>
                    <span className="text-xl font-semibold text-center">
                      Covering
                      <br />
                      Provinces
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div>
                      <GradientText
                        colors={[
                          "#FF4500",
                          "#FF7F00",
                          "#FFD700",
                          "#FF8C00",
                          "#FF6347",
                        ]}
                        animationSpeed={3}
                        className="p-2"
                      >
                        <CountUp
                          from={0}
                          to={97}
                          separator=","
                          direction="up"
                          duration={4}
                          className="text-6xl font-bold"
                        />
                        <span className="text-6xl font-bold">%</span>
                      </GradientText>
                    </div>
                    <span className="text-xl font-semibold">
                      Finished Projects
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MappingSection;
