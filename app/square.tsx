import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Triangle() {
  const router = useRouter();

  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [area, setArea] = useState(0);

  function calculateArea() {
    const w = parseFloat(width);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h)) {
      setArea(0);
      return;
    }

    setArea((w * h) / 2);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>คำนวณพื้นที่สามเหลี่ยม</Text>

      <View style={styles.card}>
        <Text style={styles.area}>พื้นที่ = {area.toFixed(2)} ตร.ซม.</Text>

        <TextInput
          style={styles.input}
          placeholder="ความกว้าง (ซม.)"
          keyboardType="numeric"
          value={width}
          onChangeText={setWidth}
        />

        <TextInput
          style={styles.input}
          placeholder="ความสูง (ซม.)"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
        />

        <TouchableOpacity style={styles.button} onPress={calculateArea}>
          <Text style={styles.buttonText}>คำนวณ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.green]}
          onPress={() => router.push("/pound")}
        >
          <Text style={styles.buttonText}>ไปหน้า แปลงปอนด์เป็นกิโลกรัม</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.grey]}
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
  area: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
    color: "#2E86C1",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#2E86C1",
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
    alignItems: "center",
  },
  green: {
    backgroundColor: "#27AE60",
  },
  grey: {
    backgroundColor: "#7F8C8D",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
