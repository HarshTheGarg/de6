import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { GuestOnly } from "../../components/auth/GuestOnly";

const AuthLayout = () => {
  return (
    <>
      <StatusBar style="auto" />
      <GuestOnly>
        <Stack screenOptions={{ headerShown: false, animation: "none" }} />
      </GuestOnly>
    </>
  );
};

export default AuthLayout;
