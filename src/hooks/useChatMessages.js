import { useState } from "react";
import { requestProductAnalysis } from "../services/analysisApiService.js";

const initialMessages = [
  {
    id: "assistant-welcome",
    role: "assistant",
    content:
      "Ürünleri fiyat, stok ve yorum kalitesi ekseninde karşılaştırabilirim. Başlamak için bir kategori veya ürün grubu yaz."
  }
];

function createMessage(role, content) {
  const id = window.crypto?.randomUUID?.() ?? `${role}-${Date.now()}`;

  return {
    id,
    role,
    content
  };
}

export function useChatMessages() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(content) {
    const trimmedContent = content.trim();

    if (!trimmedContent || isSending) {
      return;
    }

    setError("");
    setDraft("");
    setIsSending(true);

    const userMessage = createMessage("user", trimmedContent);
    setMessages((currentMessages) => [...currentMessages, userMessage]);

    try {
      const analysisResult = await requestProductAnalysis(trimmedContent);
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage("assistant", analysisResult.answer)
      ]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSending(false);
    }
  }

  return {
    draft,
    error,
    isSending,
    messages,
    sendMessage,
    setDraft
  };
}
