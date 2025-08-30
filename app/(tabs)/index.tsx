import { useRouter } from "expo-router";
import React from "react";
import { Button, StyleSheet, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Button
        title="Facile"
        onPress={() => router.push({
          pathname: "/quiz",
          params: { level: "facile" }
        })}
      />
      <Button
        title="Moyen"
        onPress={() => router.push({
          pathname: "/quiz",
          params: { level: "moyen" }
        })}
      />
      <Button
        title="Difficile"
        onPress={() => router.push({
          pathname: "/quiz",
          params: { level: "difficile" }
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    gap: 20
  }
});
