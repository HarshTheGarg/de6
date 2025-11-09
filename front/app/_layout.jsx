import { Stack } from "expo-router";
import { UserProvider } from "../contexts/UserContext";
import { StatusBar } from "react-native";

const RootLayout = () => {
  return (
    <UserProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(dashboard)" />
        <Stack.Screen name="(auth)" />
        </Stack>
    </UserProvider>
  );
};

export default RootLayout;
