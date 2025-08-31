import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, useColorScheme, Alert } from "react-native";
import questionsData from "./questions.json"; // JSON structuré par niveaux et stages

type Question = {
  question: string;
  options: string[];
  answer: string;
};

export default function Quiz() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const level = (params.level as string) || "facile"; // "facile" | "moyen" | "difficile"
  const stage = params.stage ? Number(params.stage) : 1; // stage courant
  const scheme = useColorScheme();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const isDark = scheme === "dark";
  const moyenneExigee = 12; // 12/20 pour valider le stage

  // Charger les questions du stage courant
  useEffect(() => {
    const pool: Question[] = (questionsData as any)[level][`stage${stage}`] || [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrent(0);
    setScore(0);
  }, [level, stage]);

  if (questions.length === 0)
    return <Text style={isDark ? styles.textDark : styles.textLight}>Chargement...</Text>;

  const currentQuestion = questions[current];

  const handleAnswer = (option: string) => {
    const newScore = score + (option === currentQuestion.answer ? 1 : 0);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setScore(newScore);
    } else {
      // Fin du stage
      if (newScore >= moyenneExigee) {
        Alert.alert("Bravo !", "Vous avez réussi ce stage.", [
          {
            text: "Continuer",
            onPress: () => {
              const nextStage = stage + 1;
              const totalStages = Object.keys((questionsData as any)[level]).length;

              if (nextStage <= totalStages) {
                // Passer au stage suivant
                router.push(`/quiz?level=${level}&stage=${nextStage}`);
              } else {
                // Tous les stages finis → débloquer niveau suivant
                let nextLevel = "";
                if (level === "facile") nextLevel = "moyen";
                else if (level === "moyen") nextLevel = "difficile";
                else nextLevel = ""; // tous niveaux finis

                if (nextLevel) {
                  router.push(`/quiz?level=${nextLevel}&stage=1`);
                } else {
                  router.push("/result"); // fin du jeu
                }
              }
            },
          },
        ]);
      } else {
        Alert.alert("Échec", "Score insuffisant, réessayez ce stage.", [
          {
            text: "Réessayer",
            onPress: () => {
              setCurrent(0);
              setScore(0);
            },
          },
        ]);
      }
    }
  };

  return (
    <View style={[styles.container, isDark ? styles.darkBackground : styles.lightBackground]}>
      <Text style={[styles.question, isDark ? styles.textDark : styles.textLight]}>
        {currentQuestion.question}
      </Text>

      {currentQuestion.options.map((opt, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.option, isDark ? styles.optionDark : styles.optionLight]}
          onPress={() => handleAnswer(opt)}
        >
          <Text style={isDark ? styles.textDark : styles.textLight}>{opt}</Text>
        </TouchableOpacity>
      ))}

      <Text style={isDark ? styles.textDark : styles.textLight}>
        {`Question ${current + 1} / ${questions.length} - Stage ${stage}`}
      </Text>
      <Text style={isDark ? styles.textDark : styles.textLight}>
        {`Score actuel: ${score}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },

  // fonds
  lightBackground: { backgroundColor: "#fff" },
  darkBackground: { backgroundColor: "#000" },

  // texte
  textLight: { color: "#000" },
  textDark: { color: "#fff" },

  // question
  question: { fontSize: 20, marginBottom: 20 },

  // options
  option: { padding: 12, marginVertical: 5, borderRadius: 5 },
  optionLight: { backgroundColor: "#ddd" },
  optionDark: { backgroundColor: "#333" },
});
