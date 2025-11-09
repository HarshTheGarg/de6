import { Text, View, StyleSheet, Pressable } from "react-native";
import { useUser } from "../../hooks/useUser";
import { AuthOnly } from "../../components/auth/AuthOnly";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";
import { Picker } from "@react-native-picker/picker";
import Loader from "../../components/Loader";

export default function Profile() {
  const { logout, user, setBloodGroup } = useUser();
  const [group, setGroup] = useState(user?.bloodGrp || "");

  const [loading, setLoading] = useState(false);

  const inset = useSafeAreaInsets();

  const updateBloodGroup = async (newGroup) => {
    try {
      setLoading(true);
      console.log("Updating blood group to:", newGroup);
      setGroup(newGroup);
      await setBloodGroup(newGroup);
      setLoading(false);
    } catch (error) {
      console.log("Failed to update blood group:", error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <AuthOnly>
      <View
        style={[
          styles.container,
          { paddingTop: inset.top, paddingBottom: inset.bottom },
        ]}
      >
        <View style={styles.card}>
          <View style={styles.textGrp}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>
          <View style={styles.textGrp}>
            <Text style={styles.label}>Blood Group: </Text>
            <Picker
              style={styles.value}
              selectedValue={group}
              onValueChange={(itemValue, itemIndex) =>
                updateBloodGroup(itemValue)
              }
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
        </View>

        <Pressable style={styles.button} onPress={logout}>
          <Text>Logout</Text>
        </Pressable>
      </View>
    </AuthOnly>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  userProfile: {
    flex: 1,
    marginTop: 50,
    width: "80%",
  },
  textGrp: {
    marginTop: 20,
    width: "100%",
    gap: 5,
  },
  label: {
    fontWeight: "bold",
    fontSize: 20,
  },
  value: {
    fontSize: 18,
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 5,
    backgroundColor: "#d0d0d0ff",
    padding: 15,
  },
  button: {
    backgroundColor: "#aab9c8ff",
    padding: 10,
    borderRadius: 5,
    marginTop: 60,
    marginBottom: 30,
    width: "90%",
    alignItems: "center",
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
});
