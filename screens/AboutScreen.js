import React from "react";

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Linking,
    Alert,
} from "react-native";

export default function AboutScreen() {

    async function openGitHub() {

        const url =
            "https://github.com/hasonateto12/attendance-clock";

        const supported =
            await Linking.canOpenURL(url);

        if (supported) {

            await Linking.openURL(url);

        } else {

            Alert.alert(
                "שגיאה",
                "לא ניתן לפתוח את הקישור"
            );

        }

    }

    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                אודות האפליקציה
            </Text>

            <Text style={styles.appName}>
                Attendance Clock
            </Text>

            <Text style={styles.description}>
                אפליקציה לניהול שעון נוכחות,
                שמירת כניסות ויציאות,
                צפייה בהיסטוריית משמרות
                וניהול פרופיל משתמש.
            </Text>

            <View style={styles.detailsContainer}>

                <Text style={styles.detailTitle}>
                    פותח על ידי:
                </Text>

                <Text style={styles.detailText}>
                    סעיד חסונה
                </Text>

                <Text style={styles.detailTitle}>
                    קורס:
                </Text>

                <Text style={styles.detailText}>
                    פיתוח אפליקציות
                </Text>

            </View>

            <TouchableOpacity
                style={styles.githubButton}
                onPress={openGitHub}
            >

                <Text style={styles.githubButtonText}>
                    פתח את הפרויקט ב־GitHub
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

    title: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },

    appName: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },

    description: {
        fontSize: 17,
        textAlign: "center",
        lineHeight: 27,
        marginBottom: 30,
    },

    detailsContainer: {
        width: "100%",
        backgroundColor: "white",
        padding: 20,
        borderRadius: 15,
        marginBottom: 30,
        elevation: 4,
    },

    detailTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 8,
        textAlign: "right",
    },

    detailText: {
        fontSize: 16,
        marginTop: 5,
        textAlign: "right",
    },

    githubButton: {
        backgroundColor: "#24292e",
        paddingVertical: 15,
        paddingHorizontal: 25,
        borderRadius: 10,
    },

    githubButtonText: {
        color: "white",
        fontSize: 17,
        fontWeight: "bold",
    },

});