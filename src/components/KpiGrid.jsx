import { CircleDollarSign, PackageCheck, ShieldCheck, TrendingUp } from "lucide-react";
import { dashboardStats } from "../utils/dashboardData.js";

const icons = {
  CircleDollarSign,
  PackageCheck,
  ShieldCheck,
  TrendingUp
};

const toneClasses = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  blue: "bg-sky-50 text-sky-700 border-sky-100",
  rose: "bg-rose-50 text-rose-700 border-rose-100"
};

export function KpiGrid() {
  return (
    <section className="grid gap-3 md:grid-cols-2 2xl:grid-cols-4" aria-label="Özet metrikler">
      {dashboardStats.map((stat) => {
        const Icon = icons[stat.icon];

        return (
          <article
            className="rounded-lg border border-stone-200 bg-white p-4 shadow-[0_18px_50px_rgba(68,64,60,0.06)]"
            key={stat.label}
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={`flex size-10 items-center justify-center rounded-lg border ${toneClasses[stat.tone]}`}
              >
                <Icon size={19} />
              </div>
              <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600">
                {stat.delta}
              </span>
            </div>
            <p className="mt-4 text-sm text-stone-500">{stat.label}</p>
            <div className="mt-1 flex items-end gap-2">
              <p className="text-2xl font-semibold tracking-normal">{stat.value}</p>
              <p className="pb-1 text-xs text-stone-500">{stat.caption}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
