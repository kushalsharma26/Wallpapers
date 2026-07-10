import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "kush wallpapers",
  description: "Curated high-resolution wallpapers for your screen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[#05070d] text-white selection:bg-fuchsia-500/40 selection:text-white">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060816]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-400 font-semibold text-black shadow-lg shadow-fuchsia-500/20">
                KW
              </div>
              <div>
                <p className="text-lg font-semibold tracking-wide text-white">kush wallpapers</p>
                <p className="text-sm text-zinc-400">Premium desktop visuals</p>
              </div>
            </div>
            <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300 sm:block">
              Curated collection
            </span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
