import express from "express";
import { protectRoute } from "../middileware/auth.middileware.js";
import { translateText } from "../controllers/ai.controller.js";

const router = express.Router();

router.use(protectRoute);
router.post("/translate", translateText);

export default router;
