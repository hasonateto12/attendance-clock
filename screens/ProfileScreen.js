import React from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>פרופיל</Text>

            <Text style={styles.text}>
                כאן יופיעו פרטי המשתמש
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20,
    },

    text: {
        fontSize: 17,
    },
});