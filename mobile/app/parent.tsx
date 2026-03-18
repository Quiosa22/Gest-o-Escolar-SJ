import { View, Text, StyleSheet } from "react-native";

export default function ParentScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Painel do Encarregado</Text>
      <Text style={styles.subtitle}>
        Acompanhe o desempenho, tarefas e avisos da escola.
      </Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Dados dos filhos</Text>
        <Text style={styles.cardText}>
          Consuma as APIs `/api/students/` e `/api/records/` para mostrar as notas e
          progresso de cada educando associado ao seu perfil.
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

