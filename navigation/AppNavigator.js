import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from "react-native";

import {
    NavigationContainer,
} from "@react-navigation/native";

import {
    createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";

import {
    createDrawerNavigator,
    DrawerContentScrollView,
    DrawerItemList,
} from "@react-navigation/drawer";

import {
    createNativeStackNavigator,
} from "@react-navigation/native-stack";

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
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ color, size }) => {
                    let iconName;

                    if (route.name === "Home") {
                        iconName = "home";
                    } else if (route.name === "History") {
                        iconName = "time";
                    }

                    return (
                        <Ionicons
                            name={iconName}
                            size={size}
                            color={color}
                        />
                    );
                },

                tabBarActiveTintColor: "#2563eb",
                tabBarInactiveTintColor: "gray",
            })}
        >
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

function CustomDrawerContent(props) {

    function logout() {

        Alert.alert(
            "התנתקות",
            "האם אתה בטוח שברצונך להתנתק?",
            [
                {
                    text: "ביטול",
                    style: "cancel",
                },
                {
                    text: "התנתק",
                    style: "destructive",

                    onPress: async () => {

                        await props.onLogout();

                    },
                },
            ]
        );

    }

    return (

        <View style={styles.drawerContainer}>

            <DrawerContentScrollView
                {...props}
                contentContainerStyle={styles.drawerContent}
            >

                <View style={styles.drawerHeader}>

                    <Text style={styles.drawerTitle}>
                        Attendance Clock
                    </Text>

                    <Text style={styles.drawerSubtitle}>
                        מערכת ניהול נוכחות
                    </Text>

                </View>

                <DrawerItemList {...props} />

            </DrawerContentScrollView>

            <TouchableOpacity
                style={styles.logoutButton}
                onPress={logout}
            >

                <Text style={styles.logoutText}>
                    התנתק
                </Text>

            </TouchableOpacity>

        </View>

    );

}

export default function AppNavigator({ onLogout }) {

    return (

        <NavigationContainer>

            <Drawer.Navigator
                drawerContent={(props) => (

                    <CustomDrawerContent
                        {...props}
                        onLogout={onLogout}
                    />

                )}
            >

                <Drawer.Screen
                    name="Main"
                    component={MainTabs}
                    options={{
                        title: "מסך ראשי",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="home"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{
                        title: "פרופיל",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="person"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

                <Drawer.Screen
                    name="About"
                    component={AboutScreen}
                    options={{
                        title: "אודות",
                        drawerIcon: ({ color, size }) => (
                            <Ionicons
                                name="information-circle"
                                size={size}
                                color={color}
                            />
                        ),
                    }}
                />

            </Drawer.Navigator>

        </NavigationContainer>

    );

}

const styles = StyleSheet.create({

    drawerContainer: {
        flex: 1,
    },

    drawerContent: {
        flexGrow: 1,
    },

    drawerHeader: {
        padding: 20,
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#dddddd",
    },

    drawerTitle: {
        fontSize: 22,
        fontWeight: "bold",
    },

    drawerSubtitle: {
        fontSize: 14,
        marginTop: 5,
        color: "#666666",
    },

    logoutButton: {
        margin: 20,
        padding: 15,
        borderRadius: 10,
        backgroundColor: "#d9534f",
        alignItems: "center",
    },

    logoutText: {
        color: "white",
        fontSize: 17,
        fontWeight: "bold",
    },

});