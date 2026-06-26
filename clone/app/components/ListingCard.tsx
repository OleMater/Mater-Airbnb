import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/app/lib/data";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/room/${listing.id}`}
      className="group block overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
    >
      <div className="relative h-64 overflow-hidden sm:h-52">
        <Image
          src={listing.image}
          alt={listing.title}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, 33vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-slate-950/0 transition duration-300 group-hover:bg-slate-950/30" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-slate-950/80 to-transparent px-4 py-3 opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="text-sm font-semibold text-white">View room details</span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-500">
          <span>{listing.location}</span>
          <span className="font-semibold text-slate-950">{listing.price}</span>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-slate-950">{listing.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{listing.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{listing.type}</span>
          <span>·</span>
          <span>{listing.guests}</span>
          <span>·</span>
          <span>★ {listing.rating}</span>
        </div>
      </div>
    </Link>
  );
}
