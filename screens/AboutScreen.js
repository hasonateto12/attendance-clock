import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>About</Text>

            <Text style={styles.text}>
                Attendance Clock
            </Text>

            <Text style={styles.text}>
                Software Engineering
            </Text>

            <Text style={styles.text}>
                Kinneret College
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 20,
    },

    text: {
        fontSize: 18,
        marginBottom: 10,
    },
});