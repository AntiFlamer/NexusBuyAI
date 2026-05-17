import {
  BarChart3,
  Boxes,
  ClipboardList,
  LayoutDashboard,
  MessageSquareText,
  Settings,
  ShoppingBag
} from "lucide-react";

const navigationItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Ürünler", icon: ShoppingBag },
  { label: "Stok", icon: Boxes },
  { label: "Raporlar", icon: BarChart3 },
  { label: "Görevler", icon: ClipboardList }
];

export function AppShell({ children, chatPanel }) {
  return (
    <div className="min-h-screen bg-[#f4f6f1] text-stone-950">
      <div className="grid min-h-screen min-w-0 lg:grid-cols-[236px_minmax(0,1fr)_392px]">
        <aside className="min-w-0 overflow-hidden border-b border-stone-200 bg-[#fbfcf7] px-4 py-4 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-4 lg:block">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-stone-950 text-white">
                <ShoppingBag size={20} strokeWidth={2.2} />
              </div>
              <div>
                <p className="text-sm font-semibold">NexusBuy AI</p>
                <p className="text-xs text-stone-500">Commerce desk</p>
              </div>
            </div>
            <button
              className="inline-flex size-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 transition hover:border-stone-300 hover:text-stone-950 lg:hidden"
              type="button"
              aria-label="Ayarlar"
              title="Ayarlar"
            >
              <Settings size={18} />
            </button>
          </div>

          <nav className="mt-5 flex max-w-full gap-2 overflow-x-auto pb-1 lg:mt-8 lg:flex-col lg:overflow-visible lg:pb-0">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  className={`flex min-w-max items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition lg:w-full ${
                    item.active
                      ? "bg-stone-950 text-white"
                      : "text-stone-600 hover:bg-white hover:text-stone-950"
                  }`}
                  type="button"
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-6 hidden rounded-lg border border-emerald-200 bg-emerald-50 p-3 lg:block">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-950">
              <MessageSquareText size={17} />
              Analiz kuyruğu
            </div>
            <p className="mt-2 text-xs leading-5 text-emerald-800">
              12 ürün takipte, 4 yorum kümesi yeniden sınıflandırılmayı bekliyor.
            </p>
          </div>
        </aside>

        <main className="min-w-0 px-4 py-5 sm:px-6 lg:px-8">{children}</main>

        <aside className="border-t border-stone-200 bg-[#fbfcf7] lg:border-l lg:border-t-0">
          {chatPanel}
        </aside>
      </div>
    </div>
  );
}
