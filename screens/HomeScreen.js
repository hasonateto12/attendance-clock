import React from "react";
import {
    View,
    Text,
    StyleSheet,
} from "react-native";

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>שעון נוכחות</Text>

            <Text style={styles.text}>
                כאן יהיה מסך הכניסה והיציאה מהמשמרת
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
        textAlign: "center",
    },
});