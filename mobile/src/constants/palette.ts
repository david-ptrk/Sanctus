import { useColorScheme } from "react-native";

import type { Colour } from "@/liturgy/calendar";

export const SWATCHES: Record<Colour, string> = {
    green: "#2E7D32",
    violet: "#6A3FA0",
    white: "#FFFFFF",
    red: "#C62828",
    rose: "#E58FA8",
};

export function usePalette() {
    const dark = useColorScheme() === "dark";
    return {
        background: dark ? "#121212" : "#F6F8FA",
        card: dark ? "#1E1F21" : "#FFFFFF",
        text: dark ? "#F1F3F4" : "#202124",
        muted: dark ? "#9AA0A6" : "#5F6368",
        selected: dark ? "#303134" : "#E3E8EF",
    };
}
