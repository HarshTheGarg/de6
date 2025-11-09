import {
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useUser } from "../../hooks/useUser";
import { useDatabase } from "../../hooks/useDatabase";
import { useEffect, useState } from "react";
import Loader from "../Loader";

const AllAlerts = () => {
  const { user } = useUser();
  const [alerts, setAlerts] = useState([]);
  const { getAlertsForBloodGroup, alertsFetched } = useDatabase();

  useEffect(() => {
    const fetchAlerts = async () => {
      const alerts = await getAlertsForBloodGroup(user.bloodGrp);
      setAlerts(alerts);
    };
    fetchAlerts();
  }, [user]);

  if (!alertsFetched) {
    return <Loader />;
  }

  if (alerts.length === 0 && alertsFetched) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>All Alerts</Text>
        <Text>No alerts available for your blood group.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Alerts</Text>
      <View style={[styles.card, { width: "100%", height: "80%" }]}>
        <View style={[styles.listItem, { borderBottomColor: "black" }]}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Blood Group</Text>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Contact Number
          </Text>
        </View>
        <FlatList
          data={alerts}
          keyExtractor={(item) => item.$id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                {item.bloodGrp}
              </Text>
              <Pressable
                onPress={() => {
                  Linking.openURL(`tel:${item.contact}`);
                }}
              >
                <Text
                  style={{
                    color: "blue",
                  }}
                >
                  {item.contact}
                </Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default AllAlerts;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    borderTopColor: "#aeacacff",
    borderTopWidth: 1,
  },
  link: {
    marginTop: 20,
    color: "blue",
    textDecorationLine: "underline",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#ddddddff",
    padding: 50,
    borderRadius: 10,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 9,
    gap: 3,
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomColor: "#aeacacff",
    borderBottomWidth: 1,
    paddingVertical: 8,
  },
});
