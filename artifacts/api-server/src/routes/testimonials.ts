import { Router } from "express";
import { db } from "@workspace/db";
import { testimonialsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { CreateTestimonialBody } from "@workspace/api-zod";

const router = Router();

router.get("/testimonials", async (req, res) => {
  try {
    const all = await db.select().from(testimonialsTable).orderBy(desc(testimonialsTable.createdAt));
    const approved = all.filter((t) => t.approved);
    return res.json(approved);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to fetch testimonials" });
  }
});

router.post("/testimonials", async (req, res) => {
  try {
    const parsed = CreateTestimonialBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid data" });

    const [testimonial] = await db.insert(testimonialsTable).values({
      customerName: parsed.data.customerName,
      customerCity: parsed.data.customerCity,
      review: parsed.data.review,
      rating: parsed.data.rating,
      eventType: parsed.data.eventType,
      approved: false,
    }).returning();

    return res.status(201).json(testimonial);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to submit testimonial" });
  }
});

export default router;
