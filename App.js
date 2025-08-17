// App.js
import React, { useState, useEffect } from "react";
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");

  // Load message from Express GET route
  useEffect(() => {
    fetch("http://10.0.2.2:5000/") // Use 10.0.2.2 for Android emulator, localhost for iOS
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error(err));
  }, []);

  // Send POST request to Express
  const sendName = async () => {
    try {
      const res = await fetch("http://10.0.2.2:5000/greet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{message}</Text>

      <View style={styles.box}>
        <TextInput
          placeholder="Enter your name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
        <Button title="Send to Server" onPress={sendName} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, marginBottom: 20 },
  box: { flexDirection: "row", alignItems: "center" },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 8,
    marginRight: 10,
    width: 150,
  },
});
