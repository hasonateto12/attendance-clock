import React from "react";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import HistoryScreen from "../screens/HistoryScreen";
import ShiftDetailsScreen from "../screens/ShiftDetailsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import AboutScreen from "../screens/AboutScreen";
import NotFoundScreen from "../screens/NotFoundScreen";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

function HistoryStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="HistoryList"
                component={HistoryScreen}
                options={{
                    title: "היסטוריית משמרות",
                }}
            />

            <Stack.Screen
                name="ShiftDetails"
                component={ShiftDetailsScreen}
                options={{
                    title: "פרטי משמרת",
                }}
            />

            <Stack.Screen
                name="NotFound"
                component={NotFoundScreen}
                options={{
                    title: "הדף לא נמצא",
                }}
            />
        </Stack.Navigator>
    );
}

function MainTabs() {
    return (
        <Tab.Navigator>
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    title: "שעון נוכחות",
                    headerShown: false,
                }}
            />

            <Tab.Screen
                name="History"
                component={HistoryStack}
                options={{
                    title: "היסטוריה",
                    headerShown: false,
                }}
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
                    component={MainTabs}
                    options={{
                        title: "מסך ראשי",
                    }}
                />

                <Drawer.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{
                        title: "פרופיל",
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