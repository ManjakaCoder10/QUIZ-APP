import { useRouter } from "expo-router";
import React, { useState, useEffect } from "react";
import { Button, StyleSheet, View, useColorScheme } from "react-native";

// Exemple de niveaux débloqués (à remplacer par un vrai état ou stockage)
const unlockedLevels = {
  facile: true,   // toujours débloqué
  moyen: false,   // débloqué après avoir fini facile
  difficile: false // débloqué après avoir fini moyen
};

export default function Index() {
  const router = useRouter();
  const scheme = useColorScheme();
  const [levels, setLevels] = useState(unlockedLevels);

  return (
    <View
      style={[
        styles.container,
        scheme === "dark" ? styles.darkBackground : styles.lightBackground
      ]}
    >
      {levels.facile && (
        <Button
          title="Facile"
          color={scheme === "dark" ? "#4CAF50" : "#2E7D32"}
          onPress={() =>
            router.push({ pathname: "/quiz", params: { level: "facile" } })
          }
        />
      )}

      {levels.moyen ? (
        <Button
          title="Moyen"
          color={scheme === "dark" ? "#FFC107" : "#FF9800"}
          onPress={() =>
            router.push({ pathname: "/quiz", params: { level: "moyen" } })
          }
        />
      ) : (
        <Button title="Moyen 🔒" disabled />
      )}

      {levels.difficile ? (
        <Button
          title="Difficile"
          color={scheme === "dark" ? "#F44336" : "#D32F2F"}
          onPress={() =>
            router.push({ pathname: "/quiz", params: { level: "difficile" } })
          }
        />
      ) : (
        <Button title="Difficile 🔒" disabled />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 20
  },
  lightBackground: { backgroundColor: "#fff" },
  darkBackground: { backgroundColor: "#000" }
});
