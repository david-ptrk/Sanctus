import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { DayCard } from "@/components/day-card";
import { usePalette } from "@/constants/palette";
import { useToday } from "@/hooks/use-today";

export default function TodayScreen() {
  const palette = usePalette();
  const today = useToday();
  
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <DayCard date={today} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
});