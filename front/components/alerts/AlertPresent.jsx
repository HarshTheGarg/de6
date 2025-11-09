import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDatabase } from "../../hooks/useDatabase";
import { useEffect, useState } from "react";
import { Picker } from "@react-native-picker/picker";

import Loader from "../Loader";

const AlertPresent = () => {
  const insets = useSafeAreaInsets();
  const {
    checkUserAlert,
    setUserAlert,
    deleteAlert,
    getEmailIds,
    resolveAlert,
  } = useDatabase();

  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [emailIds, setEmailIds] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [emailSelected, setEmailSelected] = useState(null);

  const handleDeletePress = async () => {
    setLoading(true);
    try {
      setAlert(null);
      setUserAlert(false);
      deleteAlert(alert.$id);
    } catch (e) {
      console.error("Error deleting alert:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleResolvePress = async () => {
    setLoading(true);
    resolveAlert(alert.$id, selectedEmail)
    setLoading(false);
  };

  const handleSelectedEmailChange = (itemValue) => {
    setSelectedEmail(itemValue);
    if (itemValue) {
      setEmailSelected(true);
    } else {
      setEmailSelected(false);
    }
  };

  useEffect(() => {
    const fetchUserAlert = async () => {
      const alerts = await checkUserAlert();
      if (alerts.length > 0) {
        setAlert(alerts[0]);
      }
    };
    fetchUserAlert();
  }, []);

  useEffect(() => {
    const setEmailList = async () => {
      if (alert) {
        const res = await getEmailIds(alert.bloodGrp);
        setEmailIds(res);
      }
    };
    setEmailList();
  }, [alert]);

  if (!alert) {
    return <Loader />;
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Alert Created</Text>
      <Text style={{ marginTop: 20 }}>
        Responders should contact you shortly at {alert.contact}
      </Text>

      <View style={styles.line}></View>

      <View style={styles.card}>
        <View style={styles.textGrp}>
          <Text style={styles.label}>Contact Numer</Text>
          <Text style={styles.input}>{alert.contact}</Text>
        </View>

        <View style={[styles.textGrp, { marginTop: 20 }]}>
          <Text style={styles.label}>Blood Group </Text>
          <Text style={styles.input}>{alert.bloodGrp}</Text>
        </View>

        <View style={[styles.textGrp, { marginTop: 20 }]}>
          <Text style={styles.label}>Responder</Text>
          <Picker
            selectedValue={selectedEmail}
            onValueChange={(itemValue, itemIndex) => {
              handleSelectedEmailChange(itemValue);
            }}
            style={[styles.input, { padding: 0 }]}
          >
            <Picker.Item label="Select donor email" value="" />
            {emailIds &&
              emailIds.map((emailId) => {
                return <Picker.Item label={emailId} value={emailId} />;
              })}
          </Picker>
        </View>

        {loading && <Loader />}
        {!loading && (
          <View style={styles.buttonGrp}>
            <Pressable
              style={styles.button}
              onPress={() => {
                handleDeletePress();
              }}
            >
              <Text>Delete</Text>
            </Pressable>
            <Pressable
              style={styles.button}
              onPress={() => {
                handleResolvePress();
              }}
            >
              <Text
                style={
                  !emailSelected ? { color: "#999999" } : { color: "black" }
                }
              >
                Resolve
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
};

export default AlertPresent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  line: {
    height: 1,
    backgroundColor: "#aaa",
    width: "80%",
    marginVertical: 40,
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
  textGrp: {
    width: "100%",
    gap: 5,
  },
  label: {
    fontWeight: "bold",
    fontSize: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 5,
    backgroundColor: "#d0d0d0ff",
    padding: 15,
  },
  buttonGrp: {
    marginTop: 30,
    alignItems: "center",
    flexDirection: "row",
    gap: 20,
    justifyContent: "flex-end",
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
