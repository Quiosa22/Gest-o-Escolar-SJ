import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestão Escolar SJ</Text>
      <Text style={styles.subtitle}>
        Aceda rapidamente ao painel adequado ao seu perfil.
      </Text>
      <View style={styles.links}>
        <Link href="/admin" style={[styles.link, styles.admin]}>
          Admin
        </Link>
        <Link href="/teacher" style={[styles.link, styles.teacher]}>
          Professor
        </Link>
        <Link href="/parent" style={[styles.link, styles.parent]}>
          Encarregado
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fb",
    paddingHorizontal: 24,
    paddingTop: 80,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#1f4f8b",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#4b5563",
    marginBottom: 24,
  },
  links: {
    gap: 12,
  },
  link: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 999,
    color: "#ffffff",
    fontWeight: "600",
    textAlign: "center",
    overflow: "hidden",
  },
  admin: {
    backgroundColor: "#1f4f8b",
  },
  teacher: {
    backgroundColor: "#2563eb",
  },
  parent: {
    backgroundColor: "#f59e0b",
  },
});

