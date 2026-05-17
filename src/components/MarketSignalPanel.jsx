import { Activity, ChartNoAxesColumnIncreasing, Percent, Warehouse } from "lucide-react";
import { marketSignals } from "../utils/dashboardData.js";

const icons = {
  Activity,
  ChartNoAxesColumnIncreasing,
  Percent,
  Warehouse
};

const barClasses = {
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  sky: "bg-sky-500",
  rose: "bg-rose-500"
};

export function MarketSignalPanel() {
  return (
    <section className="mt-4 rounded-lg border border-stone-200 bg-white p-4 shadow-[0_18px_50px_rgba(68,64,60,0.06)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-stone-950">Pazar sinyalleri</h2>
          <p className="mt-1 text-sm text-stone-500">
            Kategori bazlı talep, fiyat ve stok baskısı görünümü.
          </p>
        </div>
        <p className="text-sm font-medium text-stone-600">Son 24 saat</p>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {marketSignals.map((signal) => {
          const Icon = icons[signal.icon];

          return (
            <article className="rounded-lg border border-stone-200 p-4" key={signal.label}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-stone-100 text-stone-700">
                  <Icon size={18} />
                </div>
                <span className="text-sm font-semibold text-stone-950">{signal.value}</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-stone-950">{signal.label}</p>
              <p className="mt-1 text-sm text-stone-500">{signal.description}</p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-stone-100">
                <div
                  className={`h-full rounded-full ${barClasses[signal.tone]}`}
                  style={{ width: `${signal.strength}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
