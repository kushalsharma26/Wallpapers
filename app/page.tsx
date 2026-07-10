"use client";

import { useState } from "react";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import { wallpapers, Category } from "./data";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const sportsCars = ["Ferrari", "Audi", "Benz", "Mercedes", "Porsche", "Lamborghini"];

  const filteredWallpapers =
    selectedCategory === "All"
      ? wallpapers
      : wallpapers.filter((w) => w.category === selectedCategory);

  return (
    <main className="flex min-h-screen flex-col items-center">
      <Hero
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <section className="w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[1.75rem] border border-white/10 bg-[#0b1020]/90 p-6 shadow-2xl shadow-black/30 sm:p-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">Featured brands</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Sports car collection</h2>
            </div>
            <p className="text-sm text-zinc-400">A stylish folder of iconic sports car names.</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sportsCars.map((car) => (
              <div
                key={car}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-center text-lg font-semibold text-white shadow-lg shadow-black/20"
              >
                {car}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative z-20 w-full -mt-6">
        <Gallery wallpapers={filteredWallpapers} />
      </div>

      <footer className="mt-auto w-full border-t border-white/10 py-8 text-center text-zinc-300">
        <p>Built with Next.js & Tailwind CSS. Images from Unsplash.</p>
        <p className="mt-2 font-medium text-white">Created by kushal • Curated wallpapers daily</p>
      </footer>
    </main>
  );
}
