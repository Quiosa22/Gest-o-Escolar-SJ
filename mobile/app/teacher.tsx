import { View, Text, StyleSheet } from "react-native";

export default function TeacherScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Painel do Professor</Text>
      <Text style={styles.subtitle}>
        Lançamento de notas, tarefas e acompanhamento da turma.
      </Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Integração</Text>
        <Text style={styles.cardText}>
          Use as rotas `/api/records/` e `/api/tasks/` para sincronizar avaliações e
          tarefas com a web.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fb",
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1f4f8b",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#4b5563",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  cardText: {
    fontSize: 14,
    color: "#4b5563",
  },
});

