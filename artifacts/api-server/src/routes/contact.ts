import { Router } from "express";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/contact", async (req, res) => {
  try {
    const parsed = SubmitContactBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid data" });

    req.log.info({ contact: parsed.data }, "New contact inquiry received");

    return res.status(201).json({ success: true, message: "Thank you for reaching out! We will contact you within 24 hours." });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to submit contact" });
  }
});

export default router;
