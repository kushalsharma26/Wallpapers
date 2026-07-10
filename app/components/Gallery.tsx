"use client";

import Image from "next/image";
import { Wallpaper } from "../data";

interface GalleryProps {
  wallpapers: Wallpaper[];
}

export default function Gallery({ wallpapers }: GalleryProps) {
  if (wallpapers.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-zinc-500">
        No wallpapers found for this category.
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">Featured collection</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Fresh wallpapers for every mood</h2>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-400">
          {wallpapers.length} ready to enjoy
        </div>
      </div>

      <div className="gallery-grid">
        {wallpapers.map((wallpaper) => (
          <div
            key={wallpaper.id}
            className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-zinc-900/80 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
          >
            <div className="relative aspect-[3/4] overflow-hidden p-2">
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={wallpaper.url}
                  alt={wallpaper.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain transition duration-700 ease-out group-hover:scale-105"
                  unoptimized
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white italic">{wallpaper.title}</h3>
                    <p className="mt-1 text-sm text-zinc-300 italic">by {wallpaper.author}</p>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.25em] text-white/90 backdrop-blur-md">
                    {wallpaper.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
