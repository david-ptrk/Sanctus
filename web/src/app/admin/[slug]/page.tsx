import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";

import { db } from "@/db";
import { descriptions } from "@/db/schema";
import { CELEBRATIONS, slugify } from "@/lib/celebrations";
import { requireAdmin } from "@/lib/session";

import { saveDescription } from "../description-actions";

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
    await requireAdmin();
    
    const { slug } = await params;
    const name = CELEBRATIONS.find((item) => slugify(item) === slug);
    if (!name) notFound();
    
    const [row] = await db.select().from(descriptions).where(eq(descriptions.slug, slug));
    
    return (
        <main className="mx-auto max-w-2xl p-6">
            <Link href="/admin" className="text-blue-600">Back to list</Link>
            <h1 className="my-4 text-2xl font-semibold">{name}</h1>
            <form action={saveDescription.bind(null, slug)} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1">
                    Description (a few sentences)
                    <textarea
                        name="body"
                        rows={8}
                        maxLength={2000}
                        defaultValue={row?.body ?? ""}
                        className="rounded-lg border p-3"
                    />
                </label>
                <button className="self-start rounded-lg bg-blue-600 px-6 py-2 text-white">Save</button>
            </form>
        </main>
    );
}
