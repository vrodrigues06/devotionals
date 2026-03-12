import { CormorantGaramond_600SemiBold } from "@expo-google-fonts/cormorant-garamond";
import {
  OpenSans_400Regular,
  OpenSans_600SemiBold,
  OpenSans_700Bold,
  useFonts
} from "@expo-google-fonts/open-sans";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { useDailyDevotionalWeb } from "./src/hooks/useDailyDevotionalWeb";
import { HomeScreen } from "./src/screens/HomeScreen";
import { ReadingScreen } from "./src/screens/ReadingScreen";
import { colors } from "./src/theme/colors";

export default function App() {
  const [fontsLoaded] = useFonts({
    CormorantGaramond_600SemiBold,
    OpenSans_400Regular,
    OpenSans_600SemiBold,
    OpenSans_700Bold
  });
  const devotionalState = useDailyDevotionalWeb();
  const [screen, setScreen] = useState<"home" | "reading">("home");

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      {screen === "home" ? (
        <HomeScreen
          devotionalState={devotionalState}
          onOpenReading={() => setScreen("reading")}
        />
      ) : (
        <ReadingScreen
          devotionalState={devotionalState}
          onBack={() => setScreen("home")}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.canvas,
    flex: 1
  }
});
