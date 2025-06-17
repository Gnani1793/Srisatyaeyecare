import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const patients = pgTable("patients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  gender: text("gender").notNull(),
  age: integer("age").notNull(),
  examDate: text("exam_date").notNull(),
  mrNumber: text("mr_number").notNull().unique(),
  mobile: text("mobile").notNull(),
  address: text("address").notNull(),
  chiefComplaint: text("chief_complaint"),
  rightEyePower: text("right_eye_power"),
  leftEyePower: text("left_eye_power"),
  addPower: text("add_power"),
  diagnosis: text("diagnosis"),
  createdAt: text("created_at").notNull().default("now()"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPatientSchema = createInsertSchema(patients).omit({
  id: true,
  createdAt: true,
});

export const searchPatientSchema = z.object({
  name: z.string().optional(),
  mrNumber: z.string().optional(),
  mobile: z.string().optional(),
  gender: z.string().optional(),
  diagnosis: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Patient = typeof patients.$inferSelect;
export type InsertPatient = z.infer<typeof insertPatientSchema>;
export type SearchPatient = z.infer<typeof searchPatientSchema>;
