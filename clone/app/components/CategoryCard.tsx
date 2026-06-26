import Link from "next/link";

interface CategoryCardProps {
  title: string;
  subtitle: string;
  icon: string;
  href: string;
}

export default function CategoryCard({ title, subtitle, icon, href }: CategoryCardProps) {
  return (
    <Link href={href} className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="text-4xl">{icon}</div>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
    </Link>
  );
}
