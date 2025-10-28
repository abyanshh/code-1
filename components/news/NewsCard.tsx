import Image from "next/image";
import { motion } from "framer-motion";

interface NewsCardProps {
  title: string;
  date: string;
  image: string;
}

export default function NewsCard({ data }: { data: NewsCardProps }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-orange-700 transition-all duration-300 hover:scale-105"
    >
      <div className="relative w-full aspect-3/2">
        <Image
          src={data.image}
          alt={data.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <p className="text-sm mb-1">{data.date}</p>
        <h3 className="text-lg font-semibold text-muted-foreground line-clamp-2">
          {data.title}
        </h3>
      </div>
    </motion.div>
  );
}
