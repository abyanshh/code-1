'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { Separator } from "../ui/separator";

const IntroSection = () => {
  return (
    <>
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          About <span className="text-orange-600">Karlin</span>
        </motion.h1>
        <p className="text-muted-foreground text-lg">
          We are a technology company committed to delivering innovative digital
          solutions to help businesses, governments, and communities thrive in
          the modern era.
        </p>
      </div>

      <div className="flex md:flex-row flex-col gap-10 items-center container mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          
        >
          <Image
            src="/assets/about.png"
            alt="Karlin Logo"
            width={400}
            height={400}
            className="max-w-md mx-auto md:mx-0 object-contain"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold">Company Overview</h2>
          <Separator className="bg-orange-600 w-16" />
          <p className="text-muted-foreground leading-relaxed">
            PT Karlin Mastrindo didirikan pada tanggal 21 Agustus 1998. Saat ini
            PT. Karlin Mastrindo adalah perusahaan TI yang terkenal di industri
            TI dan bekerja sama dengan perusahaan TI kelas dunia seperti
            Hawlett-Packard, NetApp, Fujitsu, Epson, Lenovo, APC, Cisco, Sony,
            Microsoft, Oracle, Symantec, dan VMWare. Dengan pengalaman lebih
            dari 17 tahun di industri TI, perusahaan selalu berjalan bersama
            pelanggannya. Selain itu, kami sudah memiliki dan menjaga hubungan
            baik dengan pelanggan terpercaya dengan menciptakan dan menyediakan
            solusi luar biasa. Dan terakhir, kami hadir untuk memenuhi kepuasan
            pelanggan kami.
          </p>
        </motion.div>
      </div>
    </>
  );
};

export default IntroSection;
