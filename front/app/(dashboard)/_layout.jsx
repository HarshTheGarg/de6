import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { DatabaseProvider } from "../../contexts/DatabaseContext";

export default function DashboardLayout() {
    return (
        <DatabaseProvider>
            <StatusBar value="auto" />
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        paddingTop: 10,
                        height: 90,
                    },
                }}
            >
                <Tabs.Screen
                    name="alerts"
                    options={{
                        title: "Alerts",
                        tabBarActiveTintColor: "black",
                        tabBarInactiveTintColor: "#d2d2d2",
                        tabBarIcon: ({ focused }) => (
                            <MaterialCommunityIcons
                                name="blood-bag"
                                size={24}
                                color={focused ? "black" : "#d2d2d2"}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="history"
                    options={{
                        title: "History",
                        tabBarActiveTintColor: "black",
                        tabBarInactiveTintColor: "#d2d2d2",
                        tabBarIcon: ({focused}) => (
                            <MaterialCommunityIcons name="history" size={24} 
                                color={focused ? "black" : "#d2d2d2"}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="index"
                    options={{
                        title: "Personal Info",
                        tabBarActiveTintColor: "black",
                        tabBarInactiveTintColor: "#d2d2d2",
                        tabBarIcon: ({focused}) => (
                            <MaterialCommunityIcons name="face-man" size={24} 
                                color={focused ? "black" : "#d2d2d2"}
                            />
                        ),
                    }}
                />
            </Tabs>
        </DatabaseProvider>
    );
}
