import React, {
    useEffect,
    useState,
} from "react";

import * as ImagePicker from "expo-image-picker";
import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
    Image,
} from "react-native";

import {

    getUser,

    saveUser,

} from "../storage/StorageManager";

export default function ProfileScreen() {

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [image, setImage] = useState(null);

    useEffect(() => {

        loadUser();

    }, []);

    async function loadUser() {

        const user = await getUser();

        setUsername(user.username);

        setPassword(user.password);

        setImage(user.image);

    }

    async function updateUser() {

        await saveUser({

            username,

            password,

            image,

        });

        Alert.alert(

            "נשמר",

            "פרטי המשתמש עודכנו"

        );

    }


    async function openGallery() {

        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
            return;
        }

        const result =
            await ImagePicker.launchImageLibraryAsync({

                mediaTypes:
                ImagePicker.MediaTypeOptions.Images,

                quality: 1,

            });

        if (!result.canceled) {

            setImage(result.assets[0].uri);

        }

    }

    async function openCamera() {

        const permission =
            await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            return;
        }

        const result =
            await ImagePicker.launchCameraAsync({

                quality: 1,

            });

        if (!result.canceled) {

            setImage(result.assets[0].uri);

        }

    }

    return (

        <View style={styles.container}>

            <Text style={styles.title}>

                פרופיל

            </Text>

            <Image

                source={
                    image
                        ? { uri: image }
                        : require("../assets/profile.png")
                }

                style={{

                    width: 150,

                    height: 150,

                    borderRadius: 75,

                    alignSelf: "center",

                    marginBottom: 20,

                }}

            />

            <Button

                title="בחר מהגלריה"

                onPress={openGallery}

            />

            <View style={{ height: 10 }} />

            <Button

                title="צלם תמונה"

                onPress={openCamera}

            />

            <View style={{ height: 20 }} />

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