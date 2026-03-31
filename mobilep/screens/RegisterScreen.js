import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const register = async () => {
    setLoading(true);
    try {
      await axios.post("https://backend-tawny-seven-63.vercel.app//api/register", {
        email,
        password,
      });
      alert("Registered Successfully!");
      navigation.navigate("Login");
    } catch {
      alert("Error registering user");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Create Account</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
        color ="#150a0a"
        
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
        color="#150505"
      />

      <TouchableOpacity style={styles.button} onPress={register}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Register</Text>}
      </TouchableOpacity>

      <Text onPress={() => navigation.navigate("Login")} style={styles.link}>
        Already have account? Login
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#0f172a" },
  title: { fontSize: 28, color: "#fff", textAlign: "center", marginBottom: 30 },
  input: { backgroundColor: "#fff", padding: 12, marginBottom: 15, borderRadius: 10 },
  button: { backgroundColor: "#22c55e", padding: 15, borderRadius: 10 },
  btnText: { color: "#e6dbdb", textAlign: "center", fontSize: 16 },
  link: { color: "#38bdf8", textAlign: "center", marginTop: 15 },
});