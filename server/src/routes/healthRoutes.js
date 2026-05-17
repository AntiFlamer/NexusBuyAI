import { Router } from "express";

const router = Router();

router.get("/", (request, response) => {
  response.json({
    service: "nexusbuy-api",
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

export default router;

