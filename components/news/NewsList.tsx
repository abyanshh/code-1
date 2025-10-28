"use client";

import { useState } from "react";
import NewsCard from "./NewsCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface NewsItem {
  id: number;
  title: string;
  date: string;
  image: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Next.js 16 Hadir dengan Fitur Server Actions yang Lebih Stabil",
    date: "2 Maret 2024",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  },
  {
    id: 2,
    title: "Framework Tailwind CSS Kini Dukung Variabel Warna Dinamis",
    date: "5 April 2024",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },
  {
    id: 3,
    title: "AI Semakin Terintegrasi dalam Pengembangan Web Modern",
    date: "10 Mei 2024",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
  {
    id: 4,
    title: "Vercel Rilis Update Deployment Lebih Cepat",
    date: "22 Juni 2024",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    id: 5,
    title: "React 19 Resmi Dirilis: Apa yang Baru?",
    date: "14 Juli 2024",
    image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f",
  },
  {
    id: 6,
    title: "Prisma Tambahkan Fitur Relation Filter di Update Terbaru",
    date: "9 Agustus 2024",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
  },
  {
    id: 7,
    title: "TypeScript 6.0 Diumumkan dengan Peningkatan Performa Besar",
    date: "1 September 2024",
    image: "https://images.unsplash.com/photo-1537432376769-00aabc872d5c",
  },
  {
    id: 8,
    title: "Node.js 22 Resmi Dirilis: Stabilitas dan Keamanan Lebih Baik",
    date: "12 September 2024",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
  {
    id: 9,
    title: "OpenAI Luncurkan GPT-5 dengan Kemampuan Reasoning Lebih Dalam",
    date: "1 Oktober 2024",
    image: "https://images.unsplash.com/photo-1581092334446-1c77f81e9dff",
  },
  {
    id: 10,
    title: "Desainer UI/UX Kini Banyak Gunakan Framer dan Figma Bersamaan",
    date: "15 Oktober 2024",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
  {
    id: 11,
    title: "Ekosistem JavaScript Capai Titik Maturitas Baru di 2025",
    date: "10 Januari 2025",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
  },
  {
    id: 12,
    title: "Vite 6 Dirilis dengan Fokus pada Build Cepat dan DX Lebih Baik",
    date: "3 Februari 2025",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296",
  },
];

export default function NewsList() {
  const itemsPerPage = 6;
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(newsData.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const currentItems = newsData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="max-w-5xl mx-auto px-8 py-10">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-8">
        {currentItems.map((item) => (
          <NewsCard key={item.id} data={item} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
