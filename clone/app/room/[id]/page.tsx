import { notFound } from "next/navigation";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import RoomDetail from "@/app/components/RoomDetail";
import { rooms } from "@/app/lib/data";

interface RoomPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { id } = await params;
  const room = rooms.find((item) => item.id === id);

  if (!room) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        <section className="mb-10 rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Room detail</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-950">{room.title}</h1>
              <p className="mt-3 text-sm leading-6 text-slate-600">{room.location} · {room.guests}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700">
              {room.type}
            </div>
          </div>
        </section>

        <RoomDetail room={room} />
      </main>
      <Footer />
    </div>
  );
}
