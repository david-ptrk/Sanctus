import { useEffect, useState } from "react";
import { AppState, StyleSheet, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { type Colour } from "@/liturgy/calendar";
import { liturgicalDay } from "@/liturgy/day";

const SWATCHES: Record<Colour, string> = {
  green: "#2E7D32",
  violet: "#6A3FA0",
  white: "#FFFFFF",
  red: "#C62828",
  rose: "#E58FA8",
};

// The phone's own date, not the UTC date.
function localDate(now: Date): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export default function TodayScreen() {
  const dark = useColorScheme() === "dark";
  const [now, setNow] = useState(() => new Date());
  
  // Refresh the date when the app comes back to the foreground.
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") setNow(new Date());
    });
    return () => subscription.remove();
  }, []);
  
  const today = liturgicalDay(localDate(now));
  const text = { color: dark ? "#F1F3F4" : "#202124" };
  const muted = { color: dark ? "#9AA0A6" : "#5F6368" };
  
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: dark ? "#121212" : "#F6F8FA" }]}>
      <Text style={[styles.date, muted]}>
        {now.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </Text>
      
      <View style={[styles.card, { backgroundColor: dark ? "#1E1F21" : "#FFFFFF" }]}>
        <View style={[styles.swatch, { backgroundColor: SWATCHES[today.colour] }]} />
        <Text style={[styles.season, text]}>
          {today.season === "Ordinary Time" ? today.season : `${today.season} Season`}
        </Text>
        {today.week !== null && <Text style={[styles.detail, muted]}>Week {today.week}</Text>}
        {today.celebration && <Text style={[styles.celebration, text]}>{today.celebration}</Text>}
        {today.rank && <Text style={[styles.detail, muted]}>Rank: {today.rank}</Text>}
        <Text style={[styles.detail, muted]}>Liturgical colour: {today.colour}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  date: {
    fontSize: 16,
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
