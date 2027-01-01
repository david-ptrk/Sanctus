import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const descriptions = sqliteTable("descriptions", {
    slug: text("slug").primaryKey(),
    name: text("name").notNull(),
    body: text("body").notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});

export const sessions = sqliteTable("sessions", {
    tokenHash: text("token_hash").primaryKey(),
    expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
});

export const loginAttempts = sqliteTable("login_attempts", {
    key: text("key").primaryKey(),
    count: integer("count").notNull(),
    resetAt: integer("reset_at", { mode: "timestamp" }).notNull(),
});
