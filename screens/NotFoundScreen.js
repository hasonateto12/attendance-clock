import React from "react";

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

export default function NotFoundScreen({ navigation }) {

    return (

        <View style={styles.container}>

            <Text style={styles.icon}>
                ⚠️
            </Text>

            <Text style={styles.title}>
                הדף לא נמצא
            </Text>

            <Text style={styles.description}>
                המסך שחיפשת אינו קיים
                או שהגעת לכתובת שגויה.
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.goBack()}
            >

                <Text style={styles.buttonText}>
                    חזור
                </Text>

            </TouchableOpacity>

        </View>

    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 25,
        backgroundColor: "#f5f5f5",
    },

    icon: {
        fontSize: 80,
        marginBottom: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 15,
    },

    description: {
        fontSize: 17,
        textAlign: "center",
        color: "#666",
        lineHeight: 25,
        marginBottom: 35,
    },

    button: {
        backgroundColor: "#2563eb",
        paddingVertical: 14,
        paddingHorizontal: 35,
        borderRadius: 10,
    },

    buttonText: {
        color: "white",
        fontSize: 17,
        fontWeight: "bold",
    },

});