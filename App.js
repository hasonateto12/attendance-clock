import React, { useEffect, useState } from "react";

import {
    View,
    ActivityIndicator,
} from "react-native";

import LoginScreen from "./screens/LoginScreen";
import AppNavigator from "./navigation/AppNavigator";

import {
    saveLogin,
    removeLogin,
    isLogged,
} from "./storage/StorageManager";

export default function App() {

    const [loading, setLoading] = useState(true);
    const [logged, setLogged] = useState(false);

    useEffect(() => {

        checkLogin();

    }, []);

    async function checkLogin() {

        const result = await isLogged();

        setLogged(result);

        setLoading(false);

    }

    async function login() {

        await saveLogin();

        setLogged(true);

    }

    async function logout() {

        await removeLogin();

        setLogged(false);

    }

    if (loading) {

        return (

            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >

                <ActivityIndicator size="large" />

            </View>

        );

    }

    if (!logged) {

        return (

            <LoginScreen
                onLogin={login}
            />

        );

    }

    return (

        <AppNavigator
            onLogout={logout}
        />

    );

}