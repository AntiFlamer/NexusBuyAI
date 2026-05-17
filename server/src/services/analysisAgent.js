import {
  createProductMetrics,
  findRelevantProducts,
  mapProductForAnalysis,
  scoreProduct
} from "./productRepository.js";
import { createReviewInsights } from "./reviewSignalService.js";
import { generateGeminiAnalysis } from "./geminiClient.js";
import { createHttpError } from "../utils/httpError.js";

function buildActionList(products) {
  const leader = products[0];
  const watchList = products.slice(1);
  const actions = [
    `${leader.name} için fiyat avantajını koru ve stok seviyesini günlük takip et.`,
    "Faydasız yorumları karar metriklerinden ayırarak yorum kalitesi skorunu güncel tut."
  ];

  if (watchList.length > 0) {
    actions.push(`${watchList.map((product) => product.name).join(", ")} için fiyat ve stok alarmı kur.`);
  }

  return actions;
}

function buildFallbackAnswer(products, actions) {
  const leader = products[0];
  const usefulReviewCount = leader.reviewInsights.usefulReviews.length;
  const noisyReviewCount = leader.reviewInsights.noisyReviews.length;

  return [
    `En güçlü aday ${leader.name}. Fiyat avantajı %${leader.metrics.competitorDelta}, brüt marj %${leader.metrics.grossMargin} ve stok sağlığı %${leader.metrics.stockHealth} seviyesinde.`,
    `Yorum tarafında ${usefulReviewCount} faydalı, ${noisyReviewCount} gürültülü sinyal ayrıştırıldı; karar kalitesini en çok ürün deneyimi anlatan yorumlar destekliyor.`,
    `Önerilen aksiyon: ${actions[0]}`
  ].join("\n\n");
}

function createProviderWarning(error) {
  return {
    code: error.code ?? "provider_unavailable",
    message: error.message
  };
}

function buildGeminiPrompt({ message, products, actions }) {
  const compactContext = products.map((product) => ({
    name: product.name,
    category: product.category,
    marketplace: product.marketplace,
    price: product.price,
    stock: product.stock,
    opportunityScore: product.opportunityScore,
    metrics: product.metrics,
    usefulReviews: product.reviewInsights.usefulReviews.map((review) => ({
      title: review.title,
      sentiment: review.sentiment,
      usefulnessScore: review.usefulnessScore
    })),
    noisyReviewTitles: product.reviewInsights.noisyReviews.map((review) => review.title)
  }));

  return [
    "NexusBuy AI için e-ticaret ürün analisti gibi davran.",
    "Yanıt Türkçe, net ve karar odaklı olsun.",
    "Sadece verilen ürün, fiyat, stok ve yorum verilerine dayan.",
    "Önce en güçlü ürünü seç, sonra riskleri ve aksiyonları özetle.",
    "Yorumları faydalı ve faydasız sinyal olarak ayrıştırdığını belirt.",
    "",
    `Kullanıcı isteği: ${message}`,
    `Ürün bağlamı: ${JSON.stringify(compactContext)}`,
    `Önerilen aksiyonlar: ${JSON.stringify(actions)}`
  ].join("\n");
}

export async function runProductAnalysis(message) {
  const normalizedMessage = typeof message === "string" ? message.trim() : "";

  if (normalizedMessage.length < 3) {
    throw createHttpError(400, "Analiz için daha açıklayıcı bir ürün veya kategori gir.", {
      code: "invalid_message"
    });
  }

  const products = findRelevantProducts(normalizedMessage).map((product) => {
    const metrics = createProductMetrics(product);
    const reviewInsights = createReviewInsights(product);
    const opportunityScore = scoreProduct(metrics, reviewInsights);

    return mapProductForAnalysis(product, metrics, reviewInsights, opportunityScore);
  });

  const rankedProducts = products.sort(
    (left, right) => right.opportunityScore - left.opportunityScore
  );
  const actions = buildActionList(rankedProducts);
  const prompt = buildGeminiPrompt({
    message: normalizedMessage,
    products: rankedProducts,
    actions
  });
  let providerWarning = null;
  let geminiResult;

  try {
    geminiResult = await generateGeminiAnalysis(prompt);
  } catch (error) {
    providerWarning = createProviderWarning(error);
    geminiResult = {
      model: "gemini-fallback",
      usedGemini: false,
      text: ""
    };
  }

  const answer = geminiResult.text || buildFallbackAnswer(rankedProducts, actions);

  return {
    answer,
    products: rankedProducts,
    actions,
    meta: {
      model: geminiResult.model,
      usedGemini: geminiResult.usedGemini,
      providerWarning
    }
  };
}
