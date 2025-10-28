'use client'
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { motion } from "framer-motion";
import Link from "next/link";

const HeroSection = () => {
  return (
    <>
      <div className="relative h-screen bg-cover bg-center flex items-center justify-center">
        <Image
          src="/assets/hero.png"
          alt="hero"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative container mx-auto px-10">
          <div className="flex items-center justify-between ">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4">
              <h2 className="text-2xl font-bold text-orange-700">
                WELCOME TO KARLIN MASTRINDO
              </h2>
              <h1 className="text-4xl font-bold max-w-2xl">
                We delivering precision and reliability through smart
                integration and distribution.
              </h1>
              <div className="flex gap-6 items-center">
                <p className="text-2xl">Follow us on</p>
                <Separator className="border-orange-700 border-2 max-w-30" />
                <div className="flex gap-4 items-center">
                  <Link href={"https://www.instagram.com"}>
                    <FaFacebook className="w-6 h-6 hover:scale-120 transition hover:text-orange-500" />
                  </Link>
                  <Link href={"https://www.instagram.com"}>
                    <FaInstagram className="w-6 h-6 hover:scale-120 transition hover:text-orange-500" />
                  </Link>
                  <Link href={"https://www.instagram.com"}>
                    <FaXTwitter className="w-6 h-6 hover:scale-120 transition hover:text-orange-500" />
                  </Link>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src={"/assets/karlin.png"}
                alt="hero-logo"
                width={100}
                height={100}
                className="w-72 h-auto"
              />
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-1 flex gap-4 items-center w-full justify-center">
          <Separator className="border-orange-700 border-2 max-w-30" />
          <p>Let’s see more about us</p>
          <Separator className="border-orange-700 border-2 max-w-30" />
        </div>
      </div>
    </>
  );
};

export default HeroSection;
