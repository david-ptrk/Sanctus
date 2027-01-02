import { File, Paths } from "expo-file-system";
import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { AppState } from "react-native";

import { apiGet } from "@/lib/api";

type Descriptions = Record<string, string>; // slug -> text
type Response = { descriptions: { slug: string; body: string }[] };

const cache = () => new File(Paths.document, "descriptions.json");
const Context = createContext<Descriptions>({});

const slugify = (name: string) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function DescriptionsProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<Descriptions>({});
    
    useEffect(() => {
        async function refresh() {
            try {
                const data = await apiGet<Response>("/api/descriptions");
                const next = Object.fromEntries(data.descriptions.map((d) => [d.slug, d.body]));
                setItems(next);
                const file = cache();
                if (!file.exists) file.create();
                await file.write(JSON.stringify(next));
            } catch (error) {
                console.log("Descriptions not refreshed:", error); // offline: keep the copy
            }
        }
        
        async function start() {
            try {
                const file = cache();
                if (file.exists) setItems(JSON.parse(await file.text()));
            } catch (error) {
                console.log("Could not read saved descriptions:", error);
            }
            await refresh();
        }
        
        start();
        const subscription = AppState.addEventListener("change", (state) => {
            if (state === "active") refresh();
        });
        return () => subscription.remove();
    }, []);
    
    return <Context.Provider value={items}>{children}</Context.Provider>;
}

export function useDescription(celebration: string | null): string | undefined {
    const items = useContext(Context);
    return celebration ? items[slugify(celebration)] : undefined;
}
