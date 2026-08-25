import { Router } from "express";
import { db } from "@workspace/db";
import { bookingsTable } from "@workspace/db";
import { eq, desc, sql } from "drizzle-orm";
import {
  CreateBookingBody,
  UpdateBookingBody,
  GetBookingParams,
  UpdateBookingParams,
  DeleteBookingParams,
  ListBookingsQueryParams,
} from "@workspace/api-zod";

const router = Router();

function generateRefNumber(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `MAA-${date}-${rand}`;
}

router.get("/bookings/stats", async (req, res) => {
  try {
    const all = await db.select().from(bookingsTable).orderBy(desc(bookingsTable.createdAt));
    const now = new Date();
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const stats = {
      total: all.length,
      pending: all.filter((b) => b.status === "pending").length,
      confirmed: all.filter((b) => b.status === "confirmed").length,
      completed: all.filter((b) => b.status === "completed").length,
      rejected: all.filter((b) => b.status === "rejected").length,
      thisMonth: all.filter((b) => new Date(b.createdAt) >= thisMonthStart).length,
      recentBookings: all.slice(0, 5),
    };

    return res.json(stats);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to fetch stats" });
  }
});

router.get("/bookings", async (req, res) => {
  try {
    const parsed = ListBookingsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const { status, page = 1, limit = 20 } = params;

    let query = db.select().from(bookingsTable).orderBy(desc(bookingsTable.createdAt));
    const all = await query;

    const filtered = status ? all.filter((b) => b.status === status) : all;
    const offset = (Number(page) - 1) * Number(limit);
    const paginated = filtered.slice(offset, offset + Number(limit));

    return res.json({ bookings: paginated, total: filtered.length });
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

router.post("/bookings", async (req, res) => {
  try {
    const parsed = CreateBookingBody.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid booking data", details: parsed.error });
    }
    const data = parsed.data;

    const [booking] = await db.insert(bookingsTable).values({
      refNumber: generateRefNumber(),
      customerName: data.customerName,
      mobile: data.mobile,
      whatsapp: data.whatsapp,
      email: data.email,
      functionType: data.functionType,
      eventName: data.eventName,
      eventTime: data.eventTime,
      cateringType: data.cateringType,
      foodPreferences: data.foodPreferences ?? [],
      bookingDate: data.bookingDate,
      eventDate: data.eventDate,
      venueType: data.venueType,
      venueTypeOther: data.venueTypeOther,
      venueName: data.venueName,
      venueAddress: data.venueAddress,
      pincode: data.pincode,
      city: data.city,
      guestCount: data.guestCount,
      budgetRange: data.budgetRange,
      selectedMenu: (data.selectedMenu as Record<string, string[]>) || {},
      events: data.events ?? [],
      additionalServices: data.additionalServices ?? [],
      additionalServicesOther: data.additionalServicesOther,
      decorationRequirements: data.decorationRequirements,
      liveCounterRequirements: data.liveCounterRequirements,
      specialRequirements: data.specialRequirements,
      additionalNotes: data.additionalNotes,
      preferredContactTime: data.preferredContactTime,
      status: "pending",
    }).returning();

    return res.status(201).json(booking);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to create booking" });
  }
});

router.get("/bookings/:id", async (req, res) => {
  try {
    const parsed = GetBookingParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) return res.status(400).json({ error: "Invalid ID" });

    const [booking] = await db.select().from(bookingsTable).where(eq(bookingsTable.id, parsed.data.id));
    if (!booking) return res.status(404).json({ error: "Booking not found" });

    return res.json(booking);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to fetch booking" });
  }
});

router.patch("/bookings/:id", async (req, res) => {
  try {
    const paramParsed = UpdateBookingParams.safeParse({ id: Number(req.params.id) });
    if (!paramParsed.success) return res.status(400).json({ error: "Invalid ID" });

    const bodyParsed = UpdateBookingBody.safeParse(req.body);
    if (!bodyParsed.success) return res.status(400).json({ error: "Invalid update data" });

    const updates: Record<string, unknown> = {};
    const data = bodyParsed.data;
    if (data.status !== undefined) updates.status = data.status;
    if (data.customerName !== undefined) updates.customerName = data.customerName;
    if (data.mobile !== undefined) updates.mobile = data.mobile;
    if (data.eventDate !== undefined) updates.eventDate = data.eventDate;
    if (data.venueName !== undefined) updates.venueName = data.venueName;
    if (data.guestCount !== undefined) updates.guestCount = data.guestCount;

    const [updated] = await db
      .update(bookingsTable)
      .set(updates)
      .where(eq(bookingsTable.id, paramParsed.data.id))
      .returning();

    if (!updated) return res.status(404).json({ error: "Booking not found" });
    return res.json(updated);
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to update booking" });
  }
});

router.delete("/bookings/:id", async (req, res) => {
  try {
    const parsed = DeleteBookingParams.safeParse({ id: Number(req.params.id) });
    if (!parsed.success) return res.status(400).json({ error: "Invalid ID" });

    await db.delete(bookingsTable).where(eq(bookingsTable.id, parsed.data.id));
    return res.status(204).send();
  } catch (err) {
    req.log.error(err);
    return res.status(500).json({ error: "Failed to delete booking" });
  }
});

export default router;
