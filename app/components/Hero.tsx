"use client";

import Image from "next/image";
import { Category } from "../data";

interface HeroProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export default function Hero({ selectedCategory, onSelectCategory }: HeroProps) {
  const categories: Category[] = ["All", "Cars", "Landscapes"];

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(236,72,153,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(135deg,_#060816_0%,_#111827_100%)] py-20 sm:py-24 md:py-28">
      <div className="absolute inset-0 z-0">
        <div className="absolute left-[-8%] top-[-12%] h-56 w-56 rounded-full bg-fuchsia-500/20 blur-[120px]" />
        <div className="absolute bottom-[-12%] right-[-6%] h-64 w-64 rounded-full bg-cyan-400/20 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <div className="mb-5 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-zinc-200 backdrop-blur-md">
          Premium wallpapers for modern screens
        </div>

        <Image
          src="/eagle.png"
          alt="Eagle Logo"
          width={88}
          height={88}
          className="mb-5 h-20 w-20 rounded-2xl border border-white/10 object-cover shadow-2xl shadow-black/40"
        />

        <h1 className="mb-5 text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
          kush wallpapers
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-zinc-300 sm:text-xl">
          Discover a curated collection of cinematic cars and breathtaking landscapes designed to make every screen feel premium.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 shadow-lg shadow-black/20 backdrop-blur-md">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-white text-black shadow-lg"
                  : "text-zinc-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
