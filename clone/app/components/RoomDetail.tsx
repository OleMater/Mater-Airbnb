import Image from "next/image";
import type { RoomDetail as RoomDetailType } from "@/app/lib/data";

export default function RoomDetail({ room }: { room: RoomDetailType }) {
  return (
    <div className="space-y-8">
      <div className="space-y-6 lg:grid lg:grid-cols-[1.4fr_0.8fr] lg:items-start">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {room.images.map((src) => (
              <div key={src} className="relative overflow-hidden rounded-3xl bg-slate-100 h-56">
                <Image
                  src={src}
                  alt={room.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">Hosted by {room.host}</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">{room.title}</h2>
              </div>
              <div className="rounded-3xl bg-slate-100 px-4 py-2 text-sm text-slate-700">{room.hostBadge}</div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Location</p>
                <p className="mt-2 text-base font-medium text-slate-950">{room.location}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Availability</p>
                <p className="mt-2 text-base font-medium text-slate-950">{room.available}</p>
              </div>
            </div>
          </div>
        </div>
        <aside className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm text-slate-500">{room.type}</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950">{room.price}</p>
            </div>
            <div className="inline-flex items-center justify-center rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">★ {room.rating}</div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
            <p>{room.totalPrice}</p>
            <p className="mt-1 text-slate-500">Includes taxes and fees</p>
          </div>
          <button className="w-full rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Reserve
          </button>
          <div className="text-sm text-slate-600">
            <p className="font-semibold text-slate-950">What this place offers</p>
            <ul className="mt-4 space-y-2">
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2">
                  <span className="text-slate-400">•</span>
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-slate-950">About this stay</h3>
        <p className="mt-4 leading-7 text-slate-600">{room.about}</p>
      </div>
    </div>
  );
}
