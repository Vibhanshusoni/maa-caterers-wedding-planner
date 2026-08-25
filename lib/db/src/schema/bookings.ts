import { pgTable, text, serial, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const bookingsTable = pgTable("bookings", {
  id: serial("id").primaryKey(),
  refNumber: text("ref_number").notNull().unique(),
  customerName: text("customer_name").notNull(),
  mobile: text("mobile").notNull(),
  whatsapp: text("whatsapp"),
  email: text("email"),
  functionType: text("function_type").notNull(),
  eventName: text("event_name"),
  eventTime: text("event_time"),
  cateringType: text("catering_type"),
  foodPreferences: jsonb("food_preferences").$type<string[]>().default([]),
  bookingDate: text("booking_date"),
  eventDate: text("event_date").notNull(),
  venueType: text("venue_type"),
  venueTypeOther: text("venue_type_other"),
  venueName: text("venue_name"),
  venueAddress: text("venue_address"),
  pincode: text("pincode"),
  city: text("city"),
  guestCount: integer("guest_count").notNull(),
  budgetRange: text("budget_range"),
  selectedMenu: jsonb("selected_menu").$type<Record<string, string[]>>().default({}),
  events: jsonb("events").$type<Array<Record<string, unknown>>>().default([]),
  additionalServices: jsonb("additional_services").$type<string[]>().default([]),
  additionalServicesOther: text("additional_services_other"),
  decorationRequirements: text("decoration_requirements"),
  liveCounterRequirements: text("live_counter_requirements"),
  specialRequirements: text("special_requirements"),
  additionalNotes: text("additional_notes"),
  preferredContactTime: text("preferred_contact_time"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertBookingSchema = createInsertSchema(bookingsTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookingsTable.$inferSelect;
