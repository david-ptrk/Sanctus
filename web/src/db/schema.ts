import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const descriptions = sqliteTable("descriptions", {
    slug: text("slug").primaryKey(),
    name: text("name").notNull(),
    body: text("body").notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp" }).notNull().$defaultFn(() => new Date()),
});
