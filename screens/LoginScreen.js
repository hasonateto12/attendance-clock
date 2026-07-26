import React, {
    useRef,
    useState,
} from "react";

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
} from "react-native";

import { getUser } from "../storage/StorageManager";

export default function LoginScreen({ onLogin }) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const passwordInput = useRef(null);

    async function login() {

        Keyboard.dismiss();

        if (
            username.trim() === "" ||
            password.trim() === ""
        ) {

            Alert.alert(
                "שגיאה",
                "יש למלא שם משתמש וסיסמה"
            );

            return;
        }

        const user = await getUser();

        if (
            username.trim() === user.username &&
            password === user.password
        ) {

            await onLogin();

        } else {

            Alert.alert(
                "שגיאה",
                "שם משתמש או סיסמה שגויים"
            );

        }

    }

    return (

        <KeyboardAvoidingView
            style={styles.keyboardContainer}
            behavior={
                Platform.OS === "ios"
                    ? "padding"
                    : "height"
            }
        >

            <TouchableWithoutFeedback
                onPress={Keyboard.dismiss}
            >

                <View style={styles.container}>

                    <Text style={styles.title}>
                        Attendance Clock
                    </Text>

                    <Text style={styles.subtitle}>
                        התחבר למערכת
                    </Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Username"
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                        autoCorrect={false}
                        returnKeyType="next"
                        onSubmitEditing={() =>
                            passwordInput.current?.focus()
                        }
                        blurOnSubmit={false}
                    />

                    <TextInput
                        ref={passwordInput}
                        style={styles.input}
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        returnKeyType="done"
                        onSubmitEditing={login}
                    />

                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={login}
                    >

                        <Text style={styles.loginButtonText}>
                            Login
                        </Text>

                    </TouchableOpacity>

                </View>

            </TouchableWithoutFeedback>

        </KeyboardAvoidingView>

    );

}

const styles = StyleSheet.create({

    keyboardContainer: {
        flex: 1,
    },

    container: {
        flex: 1,
        justifyContent: "center",
        padding: 25,
        backgroundColor: "#f5f5f5",
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 18,
        textAlign: "center",
        color: "#666666",
        marginBottom: 35,
    },

    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#cccccc",
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 13,
        marginBottom: 18,
        fontSize: 16,
    },

    loginButton: {
        backgroundColor: "#2563eb",
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 5,
    },

    loginButtonText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
    },

});