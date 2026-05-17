import { env } from "../config/env.js";
import { createHttpError } from "../utils/httpError.js";

const geminiModel = "gemini-2.5-flash";
const geminiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent`;
const geminiTimeoutMs = 18000;

function extractGeminiText(payload) {
  const parts = payload?.candidates?.[0]?.content?.parts ?? [];
  return parts
    .map((part) => part.text)
    .filter(Boolean)
    .join("\n")
    .trim();
}

export async function generateGeminiAnalysis(prompt) {
  if (!env.geminiApiKey) {
    return {
      model: "gemini-unconfigured",
      usedGemini: false,
      text: ""
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), geminiTimeoutMs);

  try {
    const response = await fetch(geminiEndpoint, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": env.geminiApiKey
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          maxOutputTokens: 700,
          temperature: 0.25,
          topP: 0.82,
          thinkingConfig: {
            thinkingBudget: 0
          }
        }
      })
    });

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => null);
      throw createHttpError(502, "Gemini analysis request failed", {
        code: "gemini_provider_error",
        details: {
          status: response.status,
          providerMessage: errorPayload?.error?.message
        }
      });
    }

    const payload = await response.json();
    const text = extractGeminiText(payload);

    if (!text) {
      throw createHttpError(502, "Gemini response did not include analysis text", {
        code: "gemini_empty_response"
      });
    }

    return {
      model: geminiModel,
      usedGemini: true,
      text
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw createHttpError(504, "Gemini analysis request timed out", {
        code: "gemini_timeout"
      });
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
