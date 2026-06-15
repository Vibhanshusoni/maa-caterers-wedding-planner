import { Router } from "express";
import { db } from "@workspace/db";
import { galleryTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  AddGalleryPhotoBody,
  DeleteGalleryPhotoParams,
  ListGalleryQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/gallery", async (req, res) => {
  try {
    const parsed = ListGalleryQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};

    let photos = await db.select().from(galleryTable).orderBy(desc(galleryTable.createdAt));

    if (params.category) {
      photos = photos.filter((p) => p.category === params.category);
    }

    return res.json(photos);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to fetch gallery" });
  }
});

router.post("/gallery", async (req, res) => {
  try {
    const parsed = AddGalleryPhotoBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid data" });

    const [photo] = await db.insert(galleryTable).values({
      imageUrl: parsed.data.imageUrl,
      altText: parsed.data.altText,
      category: parsed.data.category,
    }).returning();

    return res.status(201).json(photo);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to add photo" });
  }
});

router.delete("/gallery/:id", async (req, res) => {
  try {
    const parsed = DeleteGalleryPhotoParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) return res.status(400).json({ error: "Invalid ID" });

    await db.delete(galleryTable).where(eq(galleryTable.id, parsed.data.id));
    return res.status(204).send();
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to delete photo" });
  }
});

export default router;
