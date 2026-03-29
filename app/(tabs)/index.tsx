import UserCard from "@/components/ui/userCard";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const usuarios = [
    { nome: "Nicoly", profissao: "Dev Frontend" },
    { nome: "Júlia", profissao: "Dev FullStack" },
    { nome: "Richelle", profissao: "QA" },
    { nome: "Rafael", profissao: "Product Manager" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>User Card Screen</Text>
        <Text style={styles.titulo}>Usuários</Text>
        <Text style={styles.subtitulo}>
          {usuarios.length} membros cadastrados
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      >
        {usuarios.map((u, index) => (
          <UserCard key={index} nome={u.nome} profissao={u.profissao} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#06041d",
  },
  header: {
    paddingTop: 64,
    paddingHorizontal: 28,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#051136",
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 4,
    color: "#244af5",
    marginBottom: 6,
  },
  titulo: {
    fontSize: 36,
    fontWeight: "800",
    color: "#F0F2FF",
    letterSpacing: -1,
  },
  subtitulo: {
    fontSize: 14,
    color: "#5A607A",
    marginTop: 4,
    fontWeight: "400",
  },
  lista: {
    padding: 20,
    gap: 14,
  },
});