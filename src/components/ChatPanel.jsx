import { Bot, LoaderCircle, SendHorizontal, UserRound } from "lucide-react";
import { useChatMessages } from "../hooks/useChatMessages.js";

export function ChatPanel() {
  const { draft, error, isSending, messages, sendMessage, setDraft } = useChatMessages();

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(draft);
  }

  return (
    <section className="flex h-full min-h-[620px] flex-col">
      <div className="border-b border-stone-200 px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-stone-950">Analiz sohbeti</h2>
            <p className="mt-1 text-sm text-stone-500">Fiyat, stok ve yorum bağlamı.</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            Online
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.map((message) => {
          const isUser = message.role === "user";
          const Icon = isUser ? UserRound : Bot;

          return (
            <article className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`} key={message.id}>
              {!isUser && (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-950 text-white">
                  <Icon size={17} />
                </div>
              )}
              <div
                className={`max-w-[82%] whitespace-pre-line rounded-lg px-3.5 py-3 text-sm leading-6 ${
                  isUser
                    ? "bg-emerald-600 text-white"
                    : "border border-stone-200 bg-white text-stone-700"
                }`}
              >
                {message.content}
              </div>
              {isUser && (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                  <Icon size={17} />
                </div>
              )}
            </article>
          );
        })}

        {isSending && (
          <div className="flex items-center gap-2 text-sm text-stone-500">
            <LoaderCircle className="animate-spin" size={16} />
            Analiz hazırlanıyor
          </div>
        )}
      </div>

      <form className="border-t border-stone-200 p-4" onSubmit={handleSubmit}>
        {error && (
          <p className="mb-3 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </p>
        )}
        <label className="block">
          <span className="sr-only">Mesaj</span>
          <textarea
            className="min-h-24 w-full resize-none rounded-lg border border-stone-200 bg-white px-3 py-3 text-sm leading-6 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Örn. En yüksek marj potansiyeli olan kulaklıkları karşılaştır"
            value={draft}
          />
        </label>
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs text-stone-500">Fiyat · stok · yorum</p>
          <button
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-stone-950 px-4 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300"
            disabled={isSending || draft.trim().length === 0}
            type="submit"
          >
            <SendHorizontal size={17} />
            Gönder
          </button>
        </div>
      </form>
    </section>
  );
}
