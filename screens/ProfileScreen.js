import React, {
    useEffect,
    useState,
} from "react";

import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
} from "react-native";

import {

    getUser,

    saveUser,

} from "../storage/StorageManager";

export default function ProfileScreen() {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    useEffect(() => {

        loadUser();

    }, []);

    async function loadUser() {

        const user = await getUser();

        setUsername(user.username);

        setPassword(user.password);

    }

    async function updateUser() {

        await saveUser({

            username,

            password,

            image: null,

        });

        Alert.alert(

            "נשמר",

            "פרטי המשתמש עודכנו"

        );

    }

    return (

        <View style={styles.container}>

            <Text style={styles.title}>

                פרופיל

            </Text>

            <TextInput

                style={styles.input}

                placeholder="שם משתמש"

                value={username}

                onChangeText={setUsername}

            />

            <TextInput

                style={styles.input}

                placeholder="סיסמה"

                secureTextEntry

                value={password}

                onChangeText={setPassword}

            />

            <Button

                title="שמור"

                onPress={updateUser}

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

        fontSize: 28,

        fontWeight: "bold",

        textAlign: "center",

        marginBottom: 40,

    },

    input: {

        borderWidth: 1,

        borderColor: "#999",

        borderRadius: 10,

        padding: 12,

        marginBottom: 20,

    },

});