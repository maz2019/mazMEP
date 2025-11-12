import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  timestamp,
  integer,
  decimal,
  jsonb,
  index,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

/* ============================
   SESSIONS (Replit / Auth)
   ============================ */
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)]
);

/* ============================
   USERS
   ============================ */
export const users = pgTable("users", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: text("role").notNull().default("engineer"), // admin | manager | engineer | controller
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

/* ============================
   PROJECTS
   ============================ */
export const projects = pgTable("projects", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  client: text("client").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;

/* ============================
   PROJECT MEMBERS (TEAM)
   ============================ */
export const projectMembers = pgTable("project_members", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: varchar("project_id")
    .notNull()
    .references(() => projects.id),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id),
  role: text("role").notNull(), // manager, engineer, controller, viewer
});
export type ProjectMember = typeof projectMembers.$inferSelect;

/* ============================
   DRAWINGS
   ============================ */
export const drawings = pgTable("drawings", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: varchar("project_id")
    .notNull()
    .references(() => projects.id),
  name: text("name").notNull(),
  revision: text("revision").notNull(),
  fileUrl: text("file_url").notNull(),
  uploadedBy: varchar("uploaded_by")
    .notNull()
    .references(() => users.id),
  uploadDate: timestamp("upload_date").defaultNow(),
  status: text("status").default("pending"), // pending | reviewed | approved | rejected
});
export type Drawing = typeof drawings.$inferSelect;

/* ============================
   MATERIALS & BRANDS
   ============================ */
export const materialBrands = pgTable("material_brands", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category"), // mechanical | electrical | plumbing
  createdAt: timestamp("created_at").defaultNow(),
});

export const materials = pgTable("materials", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: varchar("project_id")
    .notNull()
    .references(() => projects.id),
  category: text("category").notNull(),
  subcategory: text("subcategory"),
  brand: text("brand"),
  model: text("model"),
  name: text("name").notNull(),
  unit: text("unit").notNull(),
  quantity: decimal("quantity").notNull(),
  source: text("source").notNull(), // AI | manual
  verified: text("verified").default("false"),
  createdAt: timestamp("created_at").defaultNow(),
});
export type Material = typeof materials.$inferSelect;

/* ============================
   AI TAKEOFFS
   ============================ */
export const aiTakeoffs = pgTable("ai_takeoffs", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  drawingId: varchar("drawing_id")
    .notNull()
    .references(() => drawings.id),
  extractedJson: jsonb("extracted_json").notNull(),
  verifiedBy: varchar("verified_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});
export type AiTakeoff = typeof aiTakeoffs.$inferSelect;

/* ============================
   MATERIAL REQUISITIONS
   ============================ */
export const materialRequisitions = pgTable("material_requisitions", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: varchar("project_id")
    .notNull()
    .references(() => projects.id),
  requesterId: varchar("requester_id")
    .notNull()
    .references(() => users.id),
  title: text("title").notNull(),
  justification: text("justification"),
  status: text("status").default("pending"),
  approvedByPM: varchar("approved_by_pm").references(() => users.id),
  approvedByTOM: varchar("approved_by_tom").references(() => users.id),
  rejectionReason: text("rejection_reason"),
  createdAt: timestamp("created_at").defaultNow(),
});
export type MaterialRequisition = typeof materialRequisitions.$inferSelect;

/* ============================
   TASKS
   ============================ */
export const tasks = pgTable("tasks", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: varchar("project_id")
    .notNull()
    .references(() => projects.id),
  title: text("title").notNull(),
  assignedTo: varchar("assigned_to")
    .notNull()
    .references(() => users.id),
  startDate: timestamp("start_date"),
  dueDate: timestamp("due_date").notNull(),
  status: text("status").default("pending"),
  priority: text("priority").default("medium"), // low | medium | high
});
export type Task = typeof tasks.$inferSelect;

/* ============================
   REPORTS
   ============================ */
export const reports = pgTable("reports", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  drawingId: varchar("drawing_id")
    .notNull()
    .references(() => drawings.id),
  jsonResult: jsonb("json_result").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
export type Report = typeof reports.$inferSelect;

/* ============================
   ACTIVITY LOGS
   ============================ */
export const logs = pgTable("logs", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").references(() => projects.id),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id),
  action: text("action").notNull(),
  details: text("details"),
  timestamp: timestamp("timestamp").defaultNow(),
});
export type Log = typeof logs.$inferSelect;

/* ============================
   SAAS SUBSCRIPTIONS (Future)
   ============================ */
export const subscriptionPlans = pgTable("subscription_plans", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").default("USD"),
  projectLimit: integer("project_limit").default(1),
  userLimit: integer("user_limit").default(3),
  features: jsonb("features").$type<string[]>(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const subscriptions = pgTable("subscriptions", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id),
  planId: varchar("plan_id")
    .notNull()
    .references(() => subscriptionPlans.id),
  startDate: timestamp("start_date").defaultNow(),
  endDate: timestamp("end_date"),
  status: text("status").default("active"),
  paymentProvider: text("payment_provider"),
  paymentRef: text("payment_ref"),
  createdAt: timestamp("created_at").defaultNow(),
});
export type Subscription = typeof subscriptions.$inferSelect;
