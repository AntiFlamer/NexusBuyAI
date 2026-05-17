import { runProductAnalysis } from "../services/analysisAgent.js";

export async function analyzeProductRequest(request, response, next) {
  try {
    const result = await runProductAnalysis(request.body?.message);
    response.json(result);
  } catch (error) {
    next(error);
  }
}
