import Link from "next/link";
import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <Header variant="variant-2" />
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-5 px-5 pt-32 pb-20">
        <p className="text-sm font-bold tracking-widest text-[#F4A261]">404</p>
        <h1 className="font-playfair-display text-3xl md:text-5xl font-bold text-[#2D2D2D]">
          This page has moved or no longer exists
        </h1>
        <p className="max-w-xl text-[#2D2D2D]/70">
          The trip or article you were looking for may have ended or been
          renamed. Our current packages and destinations are just a click away.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <Link
            href="/packages"
            className="bg-[#2D2D2D] text-white px-6 py-3 rounded-lg hover:opacity-80 transition-opacity"
          >
            View packages
          </Link>
          <Link
            href="/destinations"
            className="border border-[#2D2D2D] text-[#2D2D2D] px-6 py-3 rounded-lg hover:opacity-70 transition-opacity"
          >
            Explore destinations
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
