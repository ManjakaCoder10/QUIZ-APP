import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import questionsData from "./questions.json"; // <-- chemin corrigé

type Question = {
  question: string;
  options: string[];
  answer: string;
};

export default function Quiz() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const level = params.level as string;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const pool: Question[] = (questionsData as any)[level] || [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
  }, [level]);

  if (questions.length === 0) return <Text>Chargement...</Text>;

  const currentQuestion = questions[current];

  const handleAnswer = (option: string) => {
    const newScore = score + (option === currentQuestion.answer ? 1 : 0);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setScore(newScore);
    } else {
      router.replace({
        pathname: "/result",
        params: {
          score: newScore.toString(),
          total: questions.length.toString(),
        },
      });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{currentQuestion.question}</Text>
      {currentQuestion.options.map((opt, i) => (
        <TouchableOpacity
          key={i}
          style={styles.option}
          onPress={() => handleAnswer(opt)}
        >
          <Text>{opt}</Text>
        </TouchableOpacity>
      ))}
      <Text>{`Question ${current + 1} / ${questions.length}`}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  question: { fontSize: 20, marginBottom: 20 },
  option: { padding: 12, marginVertical: 5, backgroundColor: "#ddd", borderRadius: 5 },
});
