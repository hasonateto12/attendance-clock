import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Button,
} from "react-native";

export default function ShiftDetailsScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>פרטי משמרת</Text>

            <Text style={styles.text}>
                כאן יוצגו פרטי המשמרת שנבחרה
            </Text>

            <Button
                title="חזור"
                onPress={() => navigation.goBack()}
            />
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
        marginBottom: 25,
    },
});