import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    try {
      const res = await axios.post("https://backend-tawny-seven-63.vercel.app//api/login", {
        email,
        password,
      });

      navigation.replace("Home", { token: res.data.token });
    } catch (err) {
      alert("Invalid email or password");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Learning App</Text>

      <TextInput placeholder="Email" style={styles.input} onChangeText={setEmail} color="rgb(30, 17, 17)"/>
      <TextInput placeholder="Password" secureTextEntry style={styles.input} onChangeText={setPassword} color="rgb(30, 17, 17)"/>

      <TouchableOpacity style={styles.button} onPress={login}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Login</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
  <Text style={styles.registerText}>
    New user? Register
  </Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#1e1e2f" },
  title: { fontSize: 28, color: "#fff", textAlign: "center", marginBottom: 30 },
  input: { backgroundColor: "#fff", padding: 12, marginBottom: 15, borderRadius: 10 },
  button: { backgroundColor: "#6c63ff", padding: 15, borderRadius: 10 },
  btnText: { color: "#d6d8db", textAlign: "center", fontSize: 16 },
  registerText: {
  color: "#00ffff",
  textAlign: "center",
  marginTop: 20,
  fontSize: 16,
  fontWeight: "bold"
},
});