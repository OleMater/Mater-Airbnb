import Link from "next/link";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 border-b border-slate-200 py-5 px-6 sm:px-10">
      <Link href="/" className="text-xl font-semibold tracking-tight text-slate-950">
        Mater Airbnb
      </Link>
      <nav className="flex items-center gap-4 text-sm text-slate-600">
        <Link href="/" className="transition hover:text-slate-950">
          Home
        </Link>
        <Link href="/catalog" className="transition hover:text-slate-950">
          Catalog
        </Link>
        <Link href="/room/1" className="rounded-full border border-slate-200 px-4 py-2 transition hover:border-slate-400">
          Room detail
        </Link>
      </nav>
    </header>
  );
}
