import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function PoundToKg() {
  const router = useRouter();
  const [pound, setPound] = useState("");
  const [kg, setKg] = useState(0);

  function calKg() {
    const p = parseFloat(pound);
    setKg(p ? p * 0.453592 : 0);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>แปลงปอนด์เป็นกิโลกรัม</Text>

      <View style={styles.card}>
        <Text style={styles.result}>
          {pound || 0} lb = {kg.toFixed(2)} kg
        </Text>

        <TextInput
          style={styles.input}
          placeholder="กรอกน้ำหนัก (ปอนด์)"
          keyboardType="numeric"
          value={pound}
          onChangeText={setPound}
        />

        <TouchableOpacity style={styles.button} onPress={calKg}>
          <Text style={styles.buttonText}>คำนวณ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.gray]}
          onPress={() => router.push("/")}
        >
          <Text style={styles.buttonText}>กลับหน้าแรก</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F7FA",
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 20,
    },
    card: {
        width: "90%",
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 12,
        elevation: 4,
    },
    result: {
        fontSize: 18,
        fontWeight: "600",
        textAlign: "center",
        marginBottom: 15,
        color: "#2E86C1",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
    },
    button: {
        backgroundColor: "#27AE60",
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});

