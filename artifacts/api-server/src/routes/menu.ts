import { Router } from "express";
import { db } from "@workspace/db";
import { menuCategoriesTable, menuItemsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import {
  CreateMenuCategoryBody,
  UpdateMenuCategoryBody,
  UpdateMenuCategoryParams,
  DeleteMenuCategoryParams,
  CreateMenuItemBody,
  UpdateMenuItemBody,
  UpdateMenuItemParams,
  DeleteMenuItemParams,
  ListMenuItemsQueryParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/menu/categories", async (req, res) => {
  try {
    const categories = await db.select().from(menuCategoriesTable).orderBy(asc(menuCategoriesTable.sortOrder));
    const items = await db.select().from(menuItemsTable).orderBy(asc(menuItemsTable.id));

    const result = categories.map((cat) => ({
      ...cat,
      items: items.filter((item) => item.categoryId === cat.id),
    }));

    return res.json(result);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to fetch menu categories" });
  }
});

router.post("/menu/categories", async (req, res) => {
  try {
    const parsed = CreateMenuCategoryBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid data" });

    const [category] = await db.insert(menuCategoriesTable).values({
      nameEn: parsed.data.nameEn,
      nameHi: parsed.data.nameHi,
      sortOrder: parsed.data.sortOrder ?? 0,
    }).returning();

    return res.status(201).json({ ...category, items: [] });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to create category" });
  }
});

router.patch("/menu/categories/:id", async (req, res) => {
  try {
    const paramParsed = UpdateMenuCategoryParams.safeParse({ id: Number(req.params.id) });
    if (!paramParsed.success) return res.status(400).json({ error: "Invalid ID" });

    const bodyParsed = UpdateMenuCategoryBody.safeParse(req.body);
    if (!bodyParsed.success) return res.status(400).json({ error: "Invalid data" });

    const updates: Record<string, unknown> = {};
    const data = bodyParsed.data;
    if (data.nameEn !== undefined) updates.nameEn = data.nameEn;
    if (data.nameHi !== undefined) updates.nameHi = data.nameHi;
    if (data.sortOrder !== undefined) updates.sortOrder = data.sortOrder;

    const [updated] = await db
      .update(menuCategoriesTable)
      .set(updates)
      .where(eq(menuCategoriesTable.id, paramParsed.data.id))
      .returning();

    if (!updated) return res.status(404).json({ error: "Category not found" });

    const items = await db.select().from(menuItemsTable).where(eq(menuItemsTable.categoryId, updated.id));
    return res.json({ ...updated, items });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to update category" });
  }
});

router.delete("/menu/categories/:id", async (req, res) => {
  try {
    const parsed = DeleteMenuCategoryParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) return res.status(400).json({ error: "Invalid ID" });

    await db.delete(menuCategoriesTable).where(eq(menuCategoriesTable.id, parsed.data.id));
    return res.status(204).send();
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to delete category" });
  }
});

router.get("/menu/items", async (req, res) => {
  try {
    const parsed = ListMenuItemsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};

    let items = await db.select().from(menuItemsTable).orderBy(asc(menuItemsTable.id));

    if (params.categoryId !== undefined) {
      items = items.filter((i) => i.categoryId === params.categoryId);
    }
    if (params.enabled !== undefined) {
      items = items.filter((i) => i.enabled === params.enabled);
    }

    return res.json(items);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to fetch menu items" });
  }
});

router.post("/menu/items", async (req, res) => {
  try {
    const parsed = CreateMenuItemBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid data" });

    const [item] = await db.insert(menuItemsTable).values({
      categoryId: parsed.data.categoryId,
      nameEn: parsed.data.nameEn,
      nameHi: parsed.data.nameHi,
      description: parsed.data.description,
      enabled: parsed.data.enabled ?? true,
    }).returning();

    return res.status(201).json(item);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to create menu item" });
  }
});

router.patch("/menu/items/:id", async (req, res) => {
  try {
    const paramParsed = UpdateMenuItemParams.safeParse({ id: Number(req.params.id) });
    if (!paramParsed.success) return res.status(400).json({ error: "Invalid ID" });

    const bodyParsed = UpdateMenuItemBody.safeParse(req.body);
    if (!bodyParsed.success) return res.status(400).json({ error: "Invalid data" });

    const updates: Record<string, unknown> = {};
    const data = bodyParsed.data;
    if (data.nameEn !== undefined) updates.nameEn = data.nameEn;
    if (data.nameHi !== undefined) updates.nameHi = data.nameHi;
    if (data.description !== undefined) updates.description = data.description;
    if (data.enabled !== undefined) updates.enabled = data.enabled;

    const [updated] = await db
      .update(menuItemsTable)
      .set(updates)
      .where(eq(menuItemsTable.id, paramParsed.data.id))
      .returning();

    if (!updated) return res.status(404).json({ error: "Item not found" });
    return res.json(updated);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to update item" });
  }
});

router.delete("/menu/items/:id", async (req, res) => {
  try {
    const parsed = DeleteMenuItemParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) return res.status(400).json({ error: "Invalid ID" });

    await db.delete(menuItemsTable).where(eq(menuItemsTable.id, parsed.data.id));
    return res.status(204).send();
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to delete item" });
  }
});

export default router;
