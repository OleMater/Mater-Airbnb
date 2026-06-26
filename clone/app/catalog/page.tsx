import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import ListingCard from "@/app/components/ListingCard";
import { searchResults } from "@/app/lib/data";

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        <section className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Search results</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-950">Comfortable stays for every trip</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Browse available stays with filters for location, trip type, and traveler needs.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700">
              Showing {searchResults.length} stays near popular destinations
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {searchResults.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
