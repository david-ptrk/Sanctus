import { db } from "@/db";
import { descriptions } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
    const rows = await db
        .select({ slug: descriptions.slug, body: descriptions.body })
        .from(descriptions);
    return Response.json({ descriptions: rows });
}
