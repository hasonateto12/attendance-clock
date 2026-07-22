import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
} from "react-native";



import { getUser } from "../storage/StorageManager";
import { saveLogin } from "../storage/StorageManager";

export default function LoginScreen({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    async function login() {

        const user = await getUser();

        if (

            username === user.username &&

            password === user.password

        ) {

            await saveLogin();

            navigation.replace("Drawer");

        }

        else {

            Alert.alert(

                "שגיאה",

                "שם משתמש או סיסמה שגויים"

            );

        }

    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Attendance Clock</Text>

            <TextInput
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
                style={styles.input}
            />

            <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
            />

            <Button
                title="Login"
                onPress={login}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 40,
    },

    input: {
        borderWidth: 1,
        borderColor: "gray",
        borderRadius: 8,
        padding: 10,
        marginBottom: 15,
    },
});