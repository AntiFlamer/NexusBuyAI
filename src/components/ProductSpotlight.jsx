import { BadgeCheck, Headphones, TimerReset, TrendingUp } from "lucide-react";
import { spotlightProduct } from "../utils/dashboardData.js";
import { formatCurrency } from "../utils/formatters.js";

export function ProductSpotlight() {
  return (
    <section className="rounded-lg border border-stone-200 bg-white p-4 shadow-[0_18px_50px_rgba(68,64,60,0.06)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-stone-950">Öne çıkan fırsat</h2>
          <p className="mt-1 text-sm text-stone-500">Kısa vadeli fiyat ve stok avantajı.</p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {spotlightProduct.confidence}% güven
        </span>
      </div>

      <div className="mt-4 flex gap-4">
        <div className="flex aspect-square w-24 shrink-0 items-center justify-center rounded-lg bg-[#d9f2df] text-emerald-800">
          <Headphones size={40} strokeWidth={1.8} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-stone-950">{spotlightProduct.name}</p>
          <p className="mt-1 text-sm text-stone-500">{spotlightProduct.category}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700">
              {formatCurrency(spotlightProduct.price)}
            </span>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
              %{spotlightProduct.discountRate} indirim
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
        <div className="rounded-lg border border-stone-200 p-3">
          <BadgeCheck className="text-emerald-600" size={18} />
          <p className="mt-2 text-xs text-stone-500">Yorum kalitesi</p>
          <p className="mt-1 text-sm font-semibold text-stone-950">{spotlightProduct.reviewQuality}</p>
        </div>
        <div className="rounded-lg border border-stone-200 p-3">
          <TrendingUp className="text-sky-600" size={18} />
          <p className="mt-2 text-xs text-stone-500">Talep ivmesi</p>
          <p className="mt-1 text-sm font-semibold text-stone-950">{spotlightProduct.demandSignal}</p>
        </div>
        <div className="rounded-lg border border-stone-200 p-3">
          <TimerReset className="text-amber-600" size={18} />
          <p className="mt-2 text-xs text-stone-500">Aksiyon penceresi</p>
          <p className="mt-1 text-sm font-semibold text-stone-950">{spotlightProduct.actionWindow}</p>
        </div>
      </div>
    </section>
  );
}
