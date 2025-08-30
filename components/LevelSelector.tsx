import React from "react";
import { View, Button, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";

type Props = NativeStackScreenProps<RootStackParamList, "LevelSelector">;

export default function LevelSelector({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Button title="Facile" onPress={() => navigation.navigate("Quiz", { level: "facile" })} />
      <Button title="Moyen" onPress={() => navigation.navigate("Quiz", { level: "moyen" })} />
      <Button title="Difficile" onPress={() => navigation.navigate("Quiz", { level: "difficile" })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" }
});
