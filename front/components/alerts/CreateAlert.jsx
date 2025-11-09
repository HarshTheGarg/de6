import { Keyboard, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Picker } from "@react-native-picker/picker";

import { useState } from "react";
import { useDatabase } from "../../hooks/useDatabase";

const CreateAlert = () => {
  const [loading, setLoading] = useState(false);
  const [group, setGroup] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");

  const { createAlert } = useDatabase();


  const handlePress = async () => {
    setLoading(true);
    Keyboard.dismiss();
    try {
      console.log(
        `Creating Alert for ${group} to be contacted with ${contact}`
      );
      await createAlert({ bloodGrp: group, contact: contact });
      setGroup("");
      setContact("");
    } catch (e) {
      setError("Failed to create alert. Please try again.");
      console.error("Error creating alert:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Alert</Text>
      <View style={styles.card}>
        <View style={styles.textGrp}>
          <Text style={styles.label}>Contact Numer</Text>
          <TextInput
            style={styles.input}
            placeholder="Contact Number"
            value={contact}
            onChangeText={setContact}
            keyboardType="number-pad"
          />
        </View>

        <View style={styles.textGrp}>
          <Text style={styles.label}>Blood Group </Text>
          <Picker
            selectedValue={group}
            onValueChange={(itemValue, itemIndex) => setGroup(itemValue)}
            style={[styles.input, { padding: 0 }]}
          >
            <Picker.Item label="Select Blood Group" value="" />
            <Picker.Item label="A+" value="A+" />
            <Picker.Item label="A-" value="A-" />
            <Picker.Item label="B+" value="B+" />
            <Picker.Item label="B-" value="B-" />
            <Picker.Item label="AB+" value="AB+" />
            <Picker.Item label="AB-" value="AB-" />
            <Picker.Item label="O+" value="O+" />
            <Picker.Item label="O-" value="O-" />
          </Picker>
        </View>

        {error !== "" && <Text style={{ color: "red" }}>{error}</Text>}
        <Pressable
          style={styles.button}
          onPress={() => {
            handlePress();
          }}
        >
          <Text style={loading && { color: "#6c6c6cff", fontWeight: "bold" }}>
            {loading ? "Creating" : "Create"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default CreateAlert;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#ddddddff",
    padding: 20,
    borderRadius: 10,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 9,
    gap: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 5,
    backgroundColor: "#d0d0d0ff",
    padding: 15,
  },
  textGrp: {
    width: "100%",
    gap: 5,
  },
  label: {
    fontWeight: "bold",
    fontSize: 20,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#b7b7b7ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 14,
  },
});
