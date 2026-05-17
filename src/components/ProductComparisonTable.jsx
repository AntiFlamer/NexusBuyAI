import { ArrowDownRight, ArrowUpRight, Headphones, MonitorSmartphone, Star, Watch } from "lucide-react";
import { comparisonProducts } from "../utils/dashboardData.js";
import { formatCurrency } from "../utils/formatters.js";

const productIcons = {
  audio: Headphones,
  wearable: Watch,
  mobile: MonitorSmartphone
};

const visualTones = {
  emerald: "bg-emerald-100 text-emerald-800",
  amber: "bg-amber-100 text-amber-800",
  sky: "bg-sky-100 text-sky-800"
};

const riskClasses = {
  Düşük: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Orta: "bg-amber-50 text-amber-700 border-amber-100",
  Yüksek: "bg-rose-50 text-rose-700 border-rose-100"
};

export function ProductComparisonTable() {
  return (
    <section className="min-w-0 rounded-lg border border-stone-200 bg-white shadow-[0_18px_50px_rgba(68,64,60,0.06)]">
      <div className="flex flex-col gap-2 border-b border-stone-200 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-stone-950">Ürün karşılaştırması</h2>
          <p className="mt-1 text-sm text-stone-500">
            Fiyat, stok ve yorum sinyallerine göre sıralanmış ürün havuzu.
          </p>
        </div>
        <button
          className="inline-flex h-10 items-center justify-center rounded-lg border border-stone-200 px-3 text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50"
          type="button"
        >
          Tümünü görüntüle
        </button>
      </div>

      <div className="max-w-full overflow-x-auto">
        <table className="min-w-[760px] table-fixed text-left text-sm">
          <thead className="bg-stone-50 text-xs uppercase text-stone-500">
            <tr>
              <th className="w-[32%] px-4 py-3 font-semibold">Ürün</th>
              <th className="w-[16%] px-4 py-3 font-semibold">Fiyat</th>
              <th className="w-[14%] px-4 py-3 font-semibold">Stok</th>
              <th className="w-[18%] px-4 py-3 font-semibold">Yorum skoru</th>
              <th className="w-[12%] px-4 py-3 font-semibold">Risk</th>
              <th className="w-[8%] px-4 py-3 font-semibold">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {comparisonProducts.map((product) => {
              const Icon = productIcons[product.visualType];
              const TrendIcon = product.trendDirection === "up" ? ArrowUpRight : ArrowDownRight;

              return (
                <tr className="transition hover:bg-stone-50" key={product.id}>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${visualTones[product.tone]}`}
                      >
                        <Icon size={21} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-stone-950">{product.name}</p>
                        <p className="mt-0.5 truncate text-xs text-stone-500">
                          {product.category} · {product.marketplace}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-stone-950">{formatCurrency(product.price)}</p>
                    <p className="text-xs text-stone-500">Marj %{product.margin}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-stone-950">{product.stock} adet</p>
                    <p className="text-xs text-stone-500">{product.stockStatus}</p>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={15} fill="currentColor" />
                      <span className="font-semibold text-stone-950">{product.reviewScore}</span>
                    </div>
                    <p className="text-xs text-stone-500">{product.reviewCount} yorum</p>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${riskClasses[product.risk]}`}
                    >
                      {product.risk}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                        product.trendDirection === "up"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      <TrendIcon size={14} />
                      {product.trend}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
