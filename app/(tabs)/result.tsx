import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, Text, useColorScheme, View } from "react-native";

export default function Result() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const score = Number(params.score);
  const total = Number(params.total);

  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  return (
    <View style={[styles.container, isDark ? styles.darkBackground : styles.lightBackground]}>
      <Text style={[styles.text, isDark ? styles.textDark : styles.textLight]}>
        Ton score : {score} / {total}
      </Text>

      {score >= total / 2 ? (
        <Text style={[styles.text, isDark ? styles.textDark : styles.textLight]}>
          🎉 Félicitations ! Niveau débloqué.
        </Text>
      ) : (
        <Text style={[styles.text, isDark ? styles.textDark : styles.textLight]}>
          😔 Score insuffisant, réessaie le stage.
        </Text>
      )}

      <Button
        title="Rejouer"
        color={isDark ? "#4CAF50" : "#2E7D32"}
        onPress={() => router.replace("/")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },

  // fonds
  lightBackground: { backgroundColor: "#fff" },
  darkBackground: { backgroundColor: "#000" },

  // texte
  text: { fontSize: 22, marginBottom: 20, textAlign: "center" },
  textLight: { color: "#000" },
  textDark: { color: "#fff" }
});
