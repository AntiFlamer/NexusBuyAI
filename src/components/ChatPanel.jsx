import { useEffect, useRef } from "react";
import { AlertTriangle, Bot, LoaderCircle, RotateCcw, SendHorizontal, UserRound } from "lucide-react";
import { useChatMessages } from "../hooks/useChatMessages.js";

export function ChatPanel() {
  const {
    canRetry,
    draft,
    error,
    isSending,
    messages,
    retryLastMessage,
    sendMessage,
    setDraft
  } = useChatMessages();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [messages, isSending]);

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
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              isSending ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"
            }`}
          >
            {isSending ? "İşleniyor" : "Online"}
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.map((message) => {
          const isUser = message.role === "user";
          const Icon = isUser ? UserRound : Bot;
          const isLoading = message.status === "loading";
          const isError = message.status === "error";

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
                    : isError
                      ? "border border-rose-100 bg-rose-50 text-rose-700"
                      : "border border-stone-200 bg-white text-stone-700"
                }`}
              >
                {isLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <LoaderCircle className="animate-spin" size={16} />
                    {message.content}
                  </span>
                ) : (
                  message.content
                )}
              </div>
              {isUser && (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                  <Icon size={17} />
                </div>
              )}
            </article>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <form className="border-t border-stone-200 p-4" onSubmit={handleSubmit}>
        {error && (
          <div className="mb-3 rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 shrink-0" size={16} />
              <p>{error}</p>
            </div>
            {canRetry && (
              <button
                className="mt-2 inline-flex h-8 items-center gap-2 rounded-lg border border-rose-200 bg-white px-3 text-xs font-semibold text-rose-700 transition hover:border-rose-300"
                type="button"
                onClick={retryLastMessage}
              >
                <RotateCcw size={14} />
                Tekrar dene
              </button>
            )}
          </div>
        )}
        <label className="block">
          <span className="sr-only">Mesaj</span>
          <textarea
            className="min-h-24 w-full resize-none rounded-lg border border-stone-200 bg-white px-3 py-3 text-sm leading-6 outline-none transition placeholder:text-stone-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 disabled:bg-stone-50 disabled:text-stone-400"
            disabled={isSending}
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
