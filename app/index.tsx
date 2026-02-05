import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>หน้าแรก</Text>

      <View style={styles.card}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/square")}
        >
          <Text style={styles.buttonText}>คำนวณพื้นที่สามเหลี่ยม</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.green]}
          onPress={() => router.push("/pound")}
        >
          <Text style={styles.buttonText}>แปลงปอนด์เป็นกิโลกรัม</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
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
  button: {
    backgroundColor: "#2E86C1",
    padding: 14,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: "center",
  },
  green: {
    backgroundColor: "#27AE60",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
