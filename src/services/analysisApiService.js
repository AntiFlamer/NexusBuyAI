const analysisTimeoutMs = 24000;

export async function requestProductAnalysis(message) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), analysisTimeoutMs);

  try {
    const response = await fetch("/api/analysis", {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(payload?.error?.message ?? "Analiz servisi şu anda yanıt veremiyor.");
    }

    if (!payload?.answer) {
      throw new Error("Analiz servisi eksik yanıt döndürdü.");
    }

    return payload;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Analiz isteği zaman aşımına uğradı. Birazdan tekrar dene.");
    }

    if (error instanceof TypeError) {
      throw new Error("Analiz servisine ulaşılamıyor. Backend sürecinin çalıştığını kontrol et.");
    }

    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}
