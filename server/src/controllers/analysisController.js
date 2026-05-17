import { runProductAnalysis } from "../services/analysisAgent.js";
import { createHttpError } from "../utils/httpError.js";

export async function analyzeProductRequest(request, response, next) {
  try {
    if (!request.is("application/json")) {
      throw createHttpError(415, "Content-Type must be application/json", {
        code: "unsupported_media_type"
      });
    }

    const result = await runProductAnalysis(request.body?.message);
    response.json(result);
  } catch (error) {
    next(error);
  }
}
