import { Link, useRouter } from "expo-router";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";

import Loader from "../../components/Loader";
import Input from "../../components/Input";
import { useUser } from "../../hooks/useUser";

const Login = () => {
  const inset = useSafeAreaInsets();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null);

  const { login, user } = useUser();

  const [isLoading, setIsLoading] = useState(false);

  const redirect = useRouter();

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await login(email, password);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Loader />
    );
  }

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View
        style={[
          styles.container,
          { paddingTop: inset.top, paddingBottom: inset.bottom },
        ]}
      >
        <Text style={styles.title}>Login to your account</Text>

        <Input
          placeholder="Email"
          keyboardType="email-address"
          style={{ marginBottom: 20, width: "80%" }}
          onChangeText={setEmail}
          value={email}
        />

        <Input
          placeholder="Password"
          secureTextEntry
          style={{ marginBottom: 20, width: "80%" }}
          onChangeText={setPassword}
          value={password}
        />

        <Pressable
          style={styles.button}
          onPress={() => {
            handleSubmit();
          }}
        >
          <Text>Login</Text>
        </Pressable>

        {error && <Text style={{ color: "red", marginTop: 20 }}>{error}</Text>}

        <View style={{ marginTop: 50 }}>
          <Text>
            Don't have an account?{" "}
            <Link style={styles.link} href="/register">
              Register
            </Link>
          </Text>
        </View>

        <Pressable
          style={[styles.button, { marginTop: 20, width: "40%", alignItems: "center" }]}
          onPress={() => {
            redirect.replace("/alerts");
          }}
        >
          <Text>Go to Alerts</Text>
        </Pressable>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#aab9c8ff",
    padding: 10,
    borderRadius: 5,
  },
  link: {
    color: "blue",
    borderBottomColor: "blue",
    borderBottomWidth: 1,
  },
});
