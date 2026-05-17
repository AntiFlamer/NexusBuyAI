import { MessageCircle, ThumbsDown, ThumbsUp } from "lucide-react";
import { reviewSignals } from "../utils/dashboardData.js";

const statusStyles = {
  useful: {
    icon: ThumbsUp,
    label: "Faydalı",
    className: "bg-emerald-50 text-emerald-700 border-emerald-100"
  },
  noisy: {
    icon: ThumbsDown,
    label: "Faydasız",
    className: "bg-stone-100 text-stone-600 border-stone-200"
  }
};

export function ReviewSignalList() {
  return (
    <section className="rounded-lg border border-stone-200 bg-white shadow-[0_18px_50px_rgba(68,64,60,0.06)]">
      <div className="border-b border-stone-200 p-4">
        <div className="flex items-center gap-2">
          <MessageCircle className="text-stone-700" size={18} />
          <h2 className="text-base font-semibold text-stone-950">Yorum sinyalleri</h2>
        </div>
        <p className="mt-1 text-sm text-stone-500">Faydalı yorum oranı ve gürültü sinyalleri.</p>
      </div>

      <div className="divide-y divide-stone-100">
        {reviewSignals.map((review) => {
          const status = statusStyles[review.status];
          const Icon = status.icon;

          return (
            <article className="p-4" key={review.id}>
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-stone-950">{review.title}</p>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-xs font-semibold ${status.className}`}
                >
                  <Icon size={13} />
                  {status.label}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-stone-600">{review.excerpt}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
