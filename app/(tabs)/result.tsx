import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Result() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const score = Number(params.score);
  const total = Number(params.total);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ton score : {score} / {total}</Text>
      <Button title="Rejouer" onPress={() => router.replace("/")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 22, marginBottom: 20 }
});
