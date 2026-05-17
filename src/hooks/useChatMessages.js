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

function createMessage(role, content, status = "sent") {
  const id = window.crypto?.randomUUID?.() ?? `${role}-${Date.now()}`;

  return {
    id,
    role,
    content,
    status
  };
}

export function useChatMessages() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const [lastFailedMessage, setLastFailedMessage] = useState("");

  function updateMessage(messageId, nextMessage) {
    setMessages((currentMessages) =>
      currentMessages.map((message) =>
        message.id === messageId ? { ...message, ...nextMessage } : message
      )
    );
  }

  async function sendMessage(content) {
    const trimmedContent = content.trim();

    if (isSending) {
      return;
    }

    if (trimmedContent.length < 3) {
      setError("Analiz için en az 3 karakterlik bir ürün veya kategori gir.");
      return;
    }

    setError("");
    setLastFailedMessage("");
    setDraft("");
    setIsSending(true);

    const userMessage = createMessage("user", trimmedContent);
    const loadingMessage = createMessage("assistant", "Analiz hazırlanıyor...", "loading");
    setMessages((currentMessages) => [...currentMessages, userMessage, loadingMessage]);

    try {
      const analysisResult = await requestProductAnalysis(trimmedContent);
      updateMessage(loadingMessage.id, {
        content: analysisResult.answer,
        status: "sent"
      });
    } catch (requestError) {
      setLastFailedMessage(trimmedContent);
      setError(requestError.message);
      updateMessage(loadingMessage.id, {
        content: "Analiz tamamlanamadı. Bağlantı veya servis durumunu kontrol edip tekrar dene.",
        status: "error"
      });
    } finally {
      setIsSending(false);
    }
  }

  function retryLastMessage() {
    if (!lastFailedMessage || isSending) {
      return;
    }

    sendMessage(lastFailedMessage);
  }

  return {
    canRetry: lastFailedMessage.length > 0 && !isSending,
    draft,
    error,
    isSending,
    messages,
    retryLastMessage,
    sendMessage,
    setDraft
  };
}
