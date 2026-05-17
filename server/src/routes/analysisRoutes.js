import { Router } from "express";
import { analyzeProductRequest } from "../controllers/analysisController.js";

const router = Router();

router.post("/", analyzeProductRequest);

export default router;
