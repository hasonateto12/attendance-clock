import React from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";

export default function HistoryScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>היסטוריית משמרות</Text>

            <Text style={styles.text}>
                כאן תופיע רשימת המשמרות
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