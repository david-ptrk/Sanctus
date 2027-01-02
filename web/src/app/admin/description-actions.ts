"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { descriptions } from "@/db/schema";
import { CELEBRATIONS, slugify } from "@/lib/celebrations";
import { requireAdmin } from "@/lib/session";

export async function saveDescription(slug: string, formData: FormData) {
    await requireAdmin();
    
    const name = CELEBRATIONS.find((item) => slugify(item) === slug);
    const value = formData.get("body");
    if (!name || typeof value !== "string") throw new Error("Invalid request");
    
    const body = value.replace(/\r\n/g, "\n").trim();
    if (body.length > 2000) throw new Error("Description is too long");
    
    if (!body) {
        // Saving an empty box removes the description.
        await db.delete(descriptions).where(eq(descriptions.slug, slug));
    } else {
        await db
            .insert(descriptions)
            .values({ slug, name, body })
            .onConflictDoUpdate({
                target: descriptions.slug,
                set: { name, body, updatedAt: new Date() },
            });
    }
    
    redirect("/admin");
}
