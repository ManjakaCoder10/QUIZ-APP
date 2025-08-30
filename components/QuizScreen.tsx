import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import questionsData from "../assets/questions.json";

type Props = NativeStackScreenProps<RootStackParamList, "Quiz">;

type Question = {
  question: string;
  options: string[];
  answer: string;
};

export default function QuizScreen({ route, navigation }: Props) {
  const { level } = route.params;
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const pool: Question[] = (questionsData as any)[level];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
  }, []);

  if (questions.length === 0) return <Text>Chargement...</Text>;

  const currentQuestion = questions[current];

  const handleAnswer = (option: string) => {
    if (option === currentQuestion.answer) setScore(score + 1);
    if (current + 1 < questions.length) setCurrent(current + 1);
    else navigation.replace("Result", { score, total: questions.length });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{currentQuestion.question}</Text>
      {currentQuestion.options.map((opt, i) => (
        <TouchableOpacity key={i} style={styles.option} onPress={() => handleAnswer(opt)}>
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
  option: { padding: 12, marginVertical: 5, backgroundColor: "#ddd", borderRadius: 5 }
});
