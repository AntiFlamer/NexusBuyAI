import { Bell, Plus, Search, SlidersHorizontal } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <p className="text-sm font-medium text-emerald-700">Pazar görünümü</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-normal text-stone-950">
          Ürün analiz merkezi
        </h1>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative block min-w-0 sm:w-72">
          <span className="sr-only">Ürün ara</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            size={18}
          />
          <input
            className="h-11 w-full rounded-lg border border-stone-200 bg-white pl-10 pr-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            placeholder="Ürün, kategori veya marka ara"
            type="search"
          />
        </label>

        <div className="flex items-center gap-2">
          <button
            className="inline-flex size-11 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition hover:border-stone-300 hover:text-stone-950"
            type="button"
            aria-label="Filtreler"
            title="Filtreler"
          >
            <SlidersHorizontal size={18} />
          </button>
          <button
            className="inline-flex size-11 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition hover:border-stone-300 hover:text-stone-950"
            type="button"
            aria-label="Bildirimler"
            title="Bildirimler"
          >
            <Bell size={18} />
          </button>
          <button
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-stone-800"
            type="button"
          >
            <Plus size={18} />
            Yeni analiz
          </button>
        </div>
      </div>
    </header>
  );
}
