import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  Text,
} from "react-native";
import { Link } from "expo-router";
import AllAlerts from "../../components/alerts/AllAlerts";
import CreateAlert from "../../components/alerts/CreateAlert";
import { useUser } from "../../hooks/useUser";
import Loader from "../../components/Loader";
import { useDatabase } from "../../hooks/useDatabase";
import AlertPresent from "../../components/alerts/AlertPresent";
import { useEffect } from "react";

export default function Alerts() {
  const { authChecked, user } = useUser();
  const { userAlert } = useDatabase();

  if (!authChecked) {
    return <Loader />;
  }

  if (userAlert) {
    return (
      <AlertPresent />
    );
  }

  if (!user?.bloodGrp || user.bloodGrp === "") {
    
    return (
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={styles.container}>
          <CreateAlert />
          <View style={styles.container}>
            <Text>Please complete your profile to view alerts.</Text>
            <Link href="/">
              <Text style={styles.link}>Go to Profile</Text>
            </Link>
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  }
  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View style={styles.container}>
        <CreateAlert />
        <AllAlerts />
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  link: {
    color: "blue",
    textDecorationLine: "underline",
  },
});
