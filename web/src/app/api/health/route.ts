import { count } from "drizzle-orm";

import { db } from "@/db";
import { descriptions } from "@/db/schema";

export async function GET() {
    const [row] = await db.select({ total: count() }).from(descriptions);
    return Response.json({ ok: true, service: "sanctus-api", descriptions: row.total });
}
