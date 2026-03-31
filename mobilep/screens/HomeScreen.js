import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  FlatList
} from "react-native";
import axios from "axios";
import { Linking } from "react-native";

export default function HomeScreen({ navigation, route }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const { token } = route.params;

  useEffect(() => {
    axios
      .get("https://backend-tawny-seven-63.vercel.app/api/courses", {
        headers: { Authorization: token },
      })
      .then((res) => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const logout = () => {
    navigation.replace("Login");
  };

  const openPDF = (url) => {
    Linking.openURL(url);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => openPDF(item.pdf)}
    >
      <Text style={styles.courseName}>📘 {item.name}</Text>
      <Text style={styles.openText}>Tap to open PDF</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>📚 Courses</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* LOADING */}
      {loading ? (
        <ActivityIndicator size="large" color="#6c63ff" />
      ) : (
        <FlatList
          data={courses}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#1e1e2f",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },

  logoutBtn: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 8,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#2c2c3e",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
  },

  courseName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  openText: {
    color: "#aaa",
    marginTop: 5,
  },
});