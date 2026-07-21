import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";

import HomeScreen from "../screens/HomeScreen";
import HistoryScreen from "../screens/HistoryScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AboutScreen from "../screens/AboutScreen";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function Tabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{ title: "שעון נוכחות" }}
            />

            <Tab.Screen
                name="History"
                component={HistoryScreen}
                options={{ title: "היסטוריה" }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{ title: "פרופיל" }}
            />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Drawer.Navigator>

                <Drawer.Screen
                    name="Main"
                    component={Tabs}
                    options={{
                        title: "מסך ראשי",
                    }}
                />

                <Drawer.Screen
                    name="About"
                    component={AboutScreen}
                    options={{
                        title: "אודות",
                    }}
                />

            </Drawer.Navigator>
        </NavigationContainer>
    );
}