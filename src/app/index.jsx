import { useState } from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView, TouchableOpacity } from "react-native-safe-area-context";
import Welcome from "../components/welcome";

export default function Homepage() {
  const [count, setCount] = useState(0);
  

  return (
    <SafeAreaView>
      <TouchableOpacity style={styles.button}>
        <Text style={{ textAlign: "center", fontWeight: "800", color: "black" }}>
          Press me
        </Text>
      </TouchableOpacity>

      <Welcome pageName="home" />
      <Text>The value of count is {count}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#ed14f5",
    padding: 20,
    height: 100,
    width: 90,
    borderRadius: 60,
    marginLeft: 20,
    marginTop: 20,
  },
});