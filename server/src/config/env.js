import dotenv from "dotenv";

dotenv.config();

const port = Number.parseInt(process.env.PORT ?? "8080", 10);

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number.isNaN(port) ? 8080 : port,
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  geminiApiKey: (process.env.VITE_GEMINI_API_KEY ?? "").trim()
};
