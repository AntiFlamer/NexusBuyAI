import { mockCatalog } from "../data/mockCatalog.js";
import { clamp, roundTo } from "../utils/math.js";

function tokenize(value) {
  return value
    .toLocaleLowerCase("tr-TR")
    .split(/[^a-zçğıöşü0-9]+/i)
    .filter((token) => token.length > 2);
}

function calculateRelevance(product, queryTokens) {
  if (queryTokens.length === 0) {
    return 0;
  }

  const searchableText = [
    product.name,
    product.category,
    product.marketplace,
    product.brand,
    ...product.searchTerms
  ]
    .join(" ")
    .toLocaleLowerCase("tr-TR");

  return queryTokens.reduce((score, token) => {
    if (searchableText.includes(token)) {
      return score + 1;
    }

    return score;
  }, 0);
}

export function findRelevantProducts(query, limit = 3) {
  const queryTokens = tokenize(query);
  // TODO: Move keyword scoring to a precomputed search index when the catalog passes in-memory limits.
  const rankedProducts = mockCatalog
    .map((product) => ({
      product,
      relevance: calculateRelevance(product, queryTokens)
    }))
    .sort((left, right) => {
      if (right.relevance !== left.relevance) {
        return right.relevance - left.relevance;
      }

      return right.product.salesVelocity - left.product.salesVelocity;
    });

  const matchedProducts = rankedProducts.filter((entry) => entry.relevance > 0);
  const source = matchedProducts.length > 0 ? matchedProducts : rankedProducts;

  return source.slice(0, limit).map((entry) => entry.product);
}

export function createProductMetrics(product) {
  const grossMargin = ((product.price - product.cost) / product.price) * 100;
  const discountRate = ((product.previousPrice - product.price) / product.previousPrice) * 100;
  const competitorDelta = ((product.competitorPrice - product.price) / product.competitorPrice) * 100;
  const stockHealth = clamp((product.stock / product.reorderPoint) * 50, 0, 100);
  const demandScore = clamp(product.salesVelocity * 2.2 + product.averageRating * 8, 0, 100);

  return {
    competitorDelta: roundTo(competitorDelta, 1),
    demandScore: roundTo(demandScore, 1),
    discountRate: roundTo(discountRate, 1),
    grossMargin: roundTo(grossMargin, 1),
    stockHealth: roundTo(stockHealth, 1)
  };
}

export function scoreProduct(metrics, reviewInsights) {
  const reviewQuality = reviewInsights.usefulRatio * 100;
  const priceScore = clamp(metrics.competitorDelta + metrics.discountRate + metrics.grossMargin, 0, 100);
  const weightedScore =
    priceScore * 0.34 +
    metrics.stockHealth * 0.23 +
    metrics.demandScore * 0.22 +
    reviewQuality * 0.21;

  return roundTo(weightedScore, 1);
}

export function mapProductForAnalysis(product, metrics, reviewInsights, opportunityScore) {
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    marketplace: product.marketplace,
    price: product.price,
    stock: product.stock,
    averageRating: product.averageRating,
    reviewCount: product.reviewCount,
    metrics,
    opportunityScore,
    reviewInsights
  };
}
