import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  // Step 1: Create state (stores number)
  const [count, setCount] = useState(5);

  // Step 2: Function to increase number
  const increaseNumber = () => {
    setCount(count + 1);
  };
const decreaseNumber = () => {
    setCount(count - 1);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter App</Text>

      <Text style={styles.number}>{count}</Text>

      <TouchableOpacity style={styles.button} onPress={increaseNumber}>
        <Text style={styles.buttonText}>Increase Number</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={decreaseNumber}>
        <Text style={styles.buttonText}>Increase Number</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#23cf5c",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  number: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#4CAF50",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

