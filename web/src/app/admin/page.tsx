import Link from "next/link";

import { db } from "@/db";
import { descriptions } from "@/db/schema";
import { CELEBRATIONS, slugify } from "@/lib/celebrations";
import { requireAdmin } from "@/lib/session";

import { logout } from "./actions";

export default async function AdminPage() {
    await requireAdmin();
    
    const rows = await db.select({ slug: descriptions.slug }).from(descriptions);
    const written = new Set(rows.map((row) => row.slug));
    
    return (
        <main className="mx-auto max-w-2xl p-6">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Sanctus admin</h1>
                <form action={logout}>
                    <button className="rounded-lg border px-4 py-2">Sign out</button>
                </form>
            </div>
            <ul className="divide-y">
                {CELEBRATIONS.map((name) => {
                    const slug = slugify(name);
                    return (
                        <li key={slug}>
                            <Link href={`/admin/${slug}`} className="flex justify-between gap-4 py-3">
                                <span>{name}</span>
                                <span className={written.has(slug) ? "text-green-600" : "text-gray-500"}>
                                    {written.has(slug) ? "Written" : "Missing"}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </main>
    );
}
