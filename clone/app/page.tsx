import Link from "next/link";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import CategoryCard from "@/app/components/CategoryCard";
import ListingCard from "@/app/components/ListingCard";
import { categories, featuredListings } from "@/app/lib/data";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        <section className="rounded-[3rem] bg-gradient-to-br from-slate-950 via-slate-800 to-slate-700 px-10 py-16 text-white shadow-2xl sm:px-16">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Welcome to Mater Airbnb</p>
            <h1 className="mt-6 text-5xl font-semibold leading-tight sm:text-6xl">Discover stays that feel like home, wherever you travel.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Browse beautiful homes, apartments, and cabins with thoughtful details for every trip.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/catalog" className="inline-flex h-14 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-slate-100">
                Browse catalog
              </Link>
              <Link href="/room/1" className="inline-flex h-14 items-center justify-center rounded-full border border-white/25 bg-white/10 px-8 text-sm font-semibold text-white transition hover:bg-white/20">
                View example room
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Featured</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Popular categories</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </section>

        <section className="mt-14">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Stay highlights</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">Featured homes</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
