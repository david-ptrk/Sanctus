import { StyleSheet, Text, View } from "react-native";

import { SWATCHES, usePalette } from "@/constants/palette";
import { liturgicalDay } from "@/liturgy/day";
import { useDescription } from "@/lib/descriptions";

// The phone's own date, not the UTC date.
export function localDate(value: Date): string {
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${value.getFullYear()}-${month}-${day}`;
}

export function DayCard({ date }: { date: Date }) {
    const palette = usePalette();
    const day = liturgicalDay(localDate(date));
    const description = useDescription(day.celebration);
    const text = { color: palette.text };
    const muted = { color: palette.muted };
    
    return (
        <View style={styles.wrapper}>
            <Text style={[styles.detail, muted]}>
                {date.toLocaleDateString("en-GB", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
                })}
            </Text>
            <View style={[styles.card, { backgroundColor: palette.card }]}>
                <View style={[styles.swatch, { backgroundColor: SWATCHES[day.colour] }]} />
                <Text style={[styles.season, text]}>
                    {day.season === "Ordinary Time" ? day.season : `${day.season} Season`}
                </Text>
                {day.week !== null && <Text style={[styles.detail, muted]}>Week {day.week}</Text>}
                {day.celebration && <Text style={[styles.celebration, text]}>{day.celebration}</Text>}
                {day.rank && <Text style={[styles.detail, muted]}>Rank: {day.rank}</Text>}
                <Text style={[styles.detail, muted]}>Liturgical colour: {day.colour}</Text>
                {description && <Text style={[styles.detail, text]}>{description}</Text>}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        gap: 12,
    },
    card: {
        borderRadius: 24,
        padding: 24,
        gap: 8,
        elevation: 2,
    },
    swatch: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: "#BDC1C6",
    },
    season: {
        fontSize: 28,
        fontWeight: "700",
    },
    celebration: {
        fontSize: 20,
        fontWeight: "600",
    },
    detail: {
        fontSize: 16,
    },
});
