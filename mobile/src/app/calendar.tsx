import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DayCard, localDate } from "@/components/day-card";
import { SWATCHES, usePalette } from "@/constants/palette";
import { useToday } from "@/hooks/use-today";
import { liturgicalDay } from "@/liturgy/day";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function CalendarScreen() {
    const palette = usePalette();
    const today = useToday();
    const [selected, setSelected] = useState(() => new Date());
    
    const year = selected.getFullYear();
    const month = selected.getMonth();
    const blanks = new Date(year, month, 1).getDay();
    const length = new Date(year, month + 1, 0).getDate();
    const cells = [
        ...Array<null>(blanks).fill(null),
        ...Array.from({ length }, (_, i) => new Date(year, month, i + 1)),
    ];
    
    const text = { color: palette.text };
    const muted = { color: palette.muted };
    const showMonth = (offset: number) => setSelected(new Date(year, month + offset, 1));
    
    return (
        <SafeAreaView style={[styles.screen, { backgroundColor: palette.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Pressable onPress={() => showMonth(-1)} hitSlop={12} accessibilityLabel="Previous month">
                        <Text style={[styles.arrow, text]}>‹</Text>
                    </Pressable>
                    <Text style={[styles.title, text]}>
                        {selected.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
                    </Text>
                    <Pressable onPress={() => showMonth(1)} hitSlop={12} accessibilityLabel="Next month">
                        <Text style={[styles.arrow, text]}>›</Text>
                    </Pressable>
                </View>
                
                <View style={styles.grid}>
                    {WEEKDAYS.map((name, i) => (
                        <Text key={i} style={[styles.cell, styles.weekday, muted]}>
                            {name}
                        </Text>
                    ))}
                    {cells.map((date, i) => {
                        if (!date) return <View key={i} style={styles.cell} />;
                        const key = localDate(date);
                        const day = liturgicalDay(key);
                        return (
                            <Pressable
                                key={key}
                                onPress={() => setSelected(date)}
                                accessibilityLabel={`${date.toDateString()}, ${day.celebration ?? day.season}`}
                                style={[
                                    styles.cell,
                                    styles.day,
                                    key === localDate(selected) && { backgroundColor: palette.selected },
                                ]}>
                                <Text
                                    style={[
                                        text,
                                        day.rank === "solemnity" && styles.solemnity,
                                        key === localDate(today) && styles.today,
                                    ]}>
                                    {date.getDate()}
                                </Text>
                                <View style={[styles.dot, { backgroundColor: SWATCHES[day.colour] }]} />
                            </Pressable>
                        );
                    })}
                </View>
                
                <Pressable onPress={() => setSelected(today)}>
                    <Text style={[styles.todayButton, text]}>Go to today</Text>
                </Pressable>
                
                <DayCard date={selected} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    content: { padding: 20, gap: 16 },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    arrow: { fontSize: 32, paddingHorizontal: 12 },
    title: { fontSize: 22, fontWeight: "700" },
    grid: { flexDirection: "row", flexWrap: "wrap" },
    cell: { width: "14.28%", alignItems: "center", paddingVertical: 8 },
    weekday: { fontWeight: "600" },
    day: { borderRadius: 16, gap: 4 },
    solemnity: { fontWeight: "800" },
    today: { textDecorationLine: "underline" },
    dot: { width: 8, height: 8, borderRadius: 4, borderWidth: 0.5, borderColor: "#80868B" },
    todayButton: { textAlign: "center", fontSize: 16, fontWeight: "600" },
});
