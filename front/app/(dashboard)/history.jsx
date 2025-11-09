import { Text, View, StyleSheet, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { Link } from "expo-router";

import { AuthOnly } from "../../components/auth/AuthOnly";
import Loader from "../../components/Loader";

import { useDatabase } from "../../hooks/useDatabase";
import { useUser } from "../../hooks/useUser";

export default function History() {
  const inset = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);

  const [donations, setDonations] = useState([]);

  const { getUserDonations } = useDatabase();
  const { user } = useUser();

  useEffect(() => {
    const getDonations = async () => {
      setLoading(true);
      const res = await getUserDonations();
      let con = res
        .map((item) => {
          return { date: new Date(item.$createdAt), id: item.$id };
        })
        .map((item) => {
        return {
          ...item,
          date: item.date.toLocaleString("en-UK", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
          }),
        };
      });

      setDonations(con);
      setLoading(false);
    };

    getDonations();
  }, [user]);

  if (loading) {
    return <Loader />;
  }

  if (!donations || donations.length == 0) {
    return (
      <AuthOnly>
        <View
          style={[
            styles.container,
            { paddingTop: inset.top, paddingBottom: inset.bottom },
          ]}
        >
          <Text style={styles.title}> History page </Text>
          <Text style={{ fontSize: 16 }}>No donations found :(</Text>
          <Text style={{ fontSize: 16 }}>
            Time to do some good. Check for{" "}
            <Link href={"/alerts"} style={styles.link}>
              Alerts
            </Link>
          </Text>
        </View>
      </AuthOnly>
    );
  }

  return (
    <AuthOnly>
      <View
        style={[
          styles.container,
          { paddingTop: inset.top, paddingBottom: inset.bottom },
        ]}
      >
        <Text style={styles.title}>Your donation history</Text>
        <View style={[styles.card, { width: "100%", height: "60%" }]}>
          <View style={[styles.listItem, { borderBottomColor: "black" }]}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              Serial Numer
            </Text>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              Donation Date
            </Text>
          </View>
          <FlatList
            data={donations}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <View style={styles.listItem}>
                <Text>{index + 1}</Text>
                <Text>{item.date}</Text>
              </View>
            )}
          />
        </View>
      </View>
    </AuthOnly>
  );
}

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
  link: {
    color: "blue",
    textDecorationLine: "underline",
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
