import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Button,
} from "react-native";

export default function NotFoundScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.number}>404</Text>

            <Text style={styles.title}>
                דף זה לא קיים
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

    number: {
        fontSize: 70,
        fontWeight: "bold",
        marginBottom: 10,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 25,
    },
});