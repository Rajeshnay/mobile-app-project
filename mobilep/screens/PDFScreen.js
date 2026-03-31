import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { Linking } from "react-native";

export default function PDFScreen({ route }) {
  const { url } = route.params;

  useEffect(() => {
    Linking.openURL(url);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );
}