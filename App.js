import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    ActivityIndicator,
} from "react-native";

import LoginScreen from "./screens/LoginScreen";

import {
    saveLogin,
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
        return <LoginScreen onLogin={login} />;
    }

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Text>ברוך הבא למערכת</Text>
        </View>
    );
}