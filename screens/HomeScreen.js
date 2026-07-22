import React, { useRef, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
} from "react-native";


import {
    getShifts,
    saveShifts,
} from "../storage/StorageManager";

export default function HomeScreen() {

    const [working, setWorking] = useState(false);

    const [entryTime, setEntryTime] = useState(null);

    const scale = useRef(new Animated.Value(1)).current;


    function playAnimation() {

        Animated.sequence([

            Animated.spring(scale, {
                toValue: 0.8,
                useNativeDriver: true,
            }),

            Animated.spring(scale, {
                toValue: 1,
                friction: 3,
                tension: 60,
                useNativeDriver: true,
            }),

        ]).start();

    }


    async function handlePress() {

        playAnimation();

        if (!working) {

            setEntryTime(new Date());

            setWorking(true);

            return;
        }

        const exitTime = new Date();

        const start = new Date(entryTime);

        const diff = exitTime - start;

        const hours = Math.floor(diff / 3600000);

        const minutes = Math.floor((diff % 3600000) / 60000);

        const shift = {

            date: start.toLocaleDateString(),

            entry: start.toLocaleTimeString(),

            exit: exitTime.toLocaleTimeString(),

            duration: `${hours} שעות ${minutes} דקות`,
        };

        const shifts = await getShifts();

        shifts.unshift(shift);

        await saveShifts(shifts);

        setWorking(false);

        setEntryTime(null);
    }

    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                שעון נוכחות
            </Text>

            <Animated.View
                style={{
                    transform: [
                        {
                            scale: scale,
                        },
                    ],
                }}
            >

                <TouchableOpacity
                    style={[
                        styles.button,
                        working
                            ? styles.exitButton
                            : styles.entryButton,
                    ]}
                    onPress={handlePress}
                >

                    <Text style={styles.buttonText}>
                        {working ? "יציאה" : "כניסה"}
                    </Text>

                </TouchableOpacity>

            </Animated.View>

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
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 60,
    },

    button: {
        width: 220,
        height: 220,
        borderRadius: 110,

        justifyContent: "center",
        alignItems: "center",

        elevation: 8,
    },

    entryButton: {
        backgroundColor: "#4CAF50",
    },

    exitButton: {
        backgroundColor: "#F44336",
    },

    buttonText: {
        color: "white",
        fontSize: 30,
        fontWeight: "bold",
    },

});