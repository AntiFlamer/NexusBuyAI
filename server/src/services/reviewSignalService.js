import { clamp, roundTo } from "../utils/math.js";

const positiveTerms = [
  "güçlü",
  "iyi",
  "yeterli",
  "konforlu",
  "hızlı",
  "tutarlı",
  "olumlu",
  "avantaj",
  "kolay",
  "stabil"
];

const negativeTerms = [
  "zayıf",
  "sert",
  "risk",
  "yüksek",
  "doluyor",
  "yıprandı",
  "beklenebilir",
  "maliyet",
  "kısıtlı",
  "sınırı"
];

const productSignalTerms = [
  "pil",
  "bağlantı",
  "mikrofon",
  "konfor",
  "gürültü",
  "sensör",
  "uyku",
  "ekran",
  "fiyat",
  "stok",
  "kampanya",
  "depolama",
  "hazne",
  "sıcaklık",
  "sessiz",
  "kalite",
  "performans",
  "kullanım"
];

function countMatches(text, terms) {
  return terms.reduce((count, term) => (text.includes(term) ? count + 1 : count), 0);
}

function getSentimentLabel(score) {
  if (score > 0.18) {
    return "positive";
  }

  if (score < -0.18) {
    return "negative";
  }

  return "mixed";
}

export function classifyReview(review) {
  const text = `${review.title} ${review.body}`.toLocaleLowerCase("tr-TR");
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const positiveScore = countMatches(text, positiveTerms);
  const negativeScore = countMatches(text, negativeTerms);
  const signalScore = countMatches(text, productSignalTerms);
  const helpfulRatio = review.totalVotes > 0 ? review.helpfulVotes / review.totalVotes : 0;
  const sentimentScore = clamp((positiveScore - negativeScore) / Math.max(wordCount / 8, 1), -1, 1);
  const evidenceScore =
    signalScore * 0.24 +
    helpfulRatio * 0.34 +
    (review.verifiedPurchase ? 0.18 : 0) +
    clamp(wordCount / 42, 0, 1) * 0.24;
  const isUseful = evidenceScore >= 0.52 && signalScore > 0;

  return {
    id: review.id,
    title: review.title,
    body: review.body,
    rating: review.rating,
    sentiment: getSentimentLabel(sentimentScore),
    sentimentScore: roundTo(sentimentScore, 2),
    usefulness: isUseful ? "useful" : "noisy",
    usefulnessScore: roundTo(clamp(evidenceScore, 0, 1), 2),
    signals: {
      helpfulRatio: roundTo(helpfulRatio, 2),
      productSignalCount: signalScore,
      verifiedPurchase: review.verifiedPurchase,
      wordCount
    }
  };
}

export function createReviewInsights(product) {
  const classifiedReviews = product.reviews.map(classifyReview);
  const usefulReviews = classifiedReviews.filter((review) => review.usefulness === "useful");
  const noisyReviews = classifiedReviews.filter((review) => review.usefulness === "noisy");
  const sentimentBalance =
    classifiedReviews.reduce((total, review) => total + review.sentimentScore, 0) /
    Math.max(classifiedReviews.length, 1);

  return {
    usefulRatio: roundTo(usefulReviews.length / Math.max(classifiedReviews.length, 1), 2),
    sentimentBalance: roundTo(sentimentBalance, 2),
    usefulReviews,
    noisyReviews,
    classifiedReviews
  };
}
