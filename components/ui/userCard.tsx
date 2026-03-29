import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type UserCardProps = {
  nome: string;
  profissao: string;
};

export default function UserCard({ nome, profissao }: UserCardProps) {
  const [online, setOnline] = useState(false);

  const iniciais = nome
    .split(" ")
    .map((p) => p[0] + p[1])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{iniciais}</Text>
        <View style={[styles.statusDot, online ? styles.dotOnline : styles.dotOffline]} />
      </View>

      <View style={styles.info}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.profissao}>{profissao}</Text>
        <Text style={[styles.statusLabel, online ? styles.labelOnline : styles.labelOffline]}>
          {online ? "● Online" : "○ Offline"}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.botao,
          online ? styles.botaoOnline : styles.botaoOffline,
          pressed && styles.botaoPressed,
        ]}
        onPress={() => setOnline((prev) => !prev)}
      >
        <Text style={[styles.botaoTexto, online ? styles.botaoTextoOnline : styles.botaoTextoOffline]}>
          {online ? "Desconectar" : "Conectar"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#141720",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderWidth: 1,
    borderColor: "#1E2230",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#1E2642",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7A9EFF",
    letterSpacing: 1,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: "absolute",
    bottom: -2,
    right: -2,
    borderWidth: 2,
    borderColor: "#141720",
  },
  dotOnline: {
    backgroundColor: "#22D37E",
  },
  dotOffline: {
    backgroundColor: "#3A3F55",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  nome: {
    fontSize: 16,
    fontWeight: "700",
    color: "#E8ECFF",
    letterSpacing: 0.2,
  },
  profissao: {
    fontSize: 13,
    color: "#5A607A",
    fontWeight: "400",
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
    letterSpacing: 0.5,
  },
  labelOnline: {
    color: "#22D37E",
  },
  labelOffline: {
    color: "#3A3F55",
  },
  botao: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1.5,
  },
  botaoOffline: {
    borderColor: "#4F6EF7",
    backgroundColor: "transparent",
  },
  botaoOnline: {
    borderColor: "#22D37E",
    backgroundColor: "rgba(34,211,126,0.08)",
  },
  botaoPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.96 }],
  },
  botaoTexto: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  botaoTextoOffline: {
    color: "#4F6EF7",
  },
  botaoTextoOnline: {
    color: "#22D37E",
  },
});