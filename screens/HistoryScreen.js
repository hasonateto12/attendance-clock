import React, {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Animated,
} from "react-native";

import { useFocusEffect } from "@react-navigation/native";

import { getShifts } from "../storage/StorageManager";

export default function HistoryScreen({ navigation }) {

    const [shifts, setShifts] = useState([]);

    const animation = useRef(
        new Animated.Value(1)
    ).current;

    useFocusEffect(

        useCallback(() => {

            loadShifts();

        }, [])

    );

    useEffect(() => {

        const loopAnimation = Animated.loop(

            Animated.sequence([

                Animated.timing(animation, {
                    toValue: 1.2,
                    duration: 700,
                    useNativeDriver: true,
                }),

                Animated.timing(animation, {
                    toValue: 1,
                    duration: 700,
                    useNativeDriver: true,
                }),

            ])

        );

        loopAnimation.start();

        return () => {

            loopAnimation.stop();

        };

    }, [animation]);

    async function loadShifts() {

        const data = await getShifts();

        setShifts(data);

    }

    if (shifts.length === 0) {

        return (

            <View style={styles.emptyContainer}>

                <Animated.View
                    style={[
                        styles.emptyAnimation,
                        {
                            transform: [
                                {
                                    scale: animation,
                                },
                            ],
                        },
                    ]}
                >

                    <Text style={styles.clockIcon}>
                        🕒
                    </Text>

                </Animated.View>

                <Text style={styles.emptyTitle}>
                    עדיין אין משמרות
                </Text>

                <Text style={styles.emptyDescription}>
                    לאחר שתבצע כניסה ויציאה,
                    המשמרת תופיע כאן.
                </Text>

            </View>

        );

    }

    return (

        <FlatList
            data={shifts}
            keyExtractor={(item, index) =>
                index.toString()
            }
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => (

                <TouchableOpacity
                    style={styles.card}
                    onPress={() =>
                        navigation.navigate(
                            "ShiftDetails",
                            {
                                shift: item,
                            }
                        )
                    }
                >

                    <Text style={styles.date}>
                        {item.date}
                    </Text>

                    <View style={styles.row}>

                        <Text style={styles.label}>
                            כניסה:
                        </Text>

                        <Text style={styles.value}>
                            {item.entry}
                        </Text>

                    </View>

                    <View style={styles.row}>

                        <Text style={styles.label}>
                            יציאה:
                        </Text>

                        <Text style={styles.value}>
                            {item.exit}
                        </Text>

                    </View>

                    <View style={styles.row}>

                        <Text style={styles.label}>
                            משך:
                        </Text>

                        <Text style={styles.value}>
                            {item.duration}
                        </Text>

                    </View>

                    <Text style={styles.detailsText}>
                        לחץ לצפייה בפרטים
                    </Text>

                </TouchableOpacity>

            )}
        />

    );

}

const styles = StyleSheet.create({

    listContainer: {
        paddingVertical: 10,
        backgroundColor: "#f5f5f5",
        flexGrow: 1,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 30,
        backgroundColor: "#f5f5f5",
    },

    emptyAnimation: {
        marginBottom: 25,
    },

    clockIcon: {
        fontSize: 80,
    },

    emptyTitle: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 12,
    },

    emptyDescription: {
        fontSize: 16,
        color: "#666666",
        textAlign: "center",
        lineHeight: 24,
    },

    card: {
        backgroundColor: "white",
        marginHorizontal: 15,
        marginVertical: 8,
        padding: 18,
        borderRadius: 14,
        elevation: 4,
    },

    date: {
        fontSize: 19,
        fontWeight: "bold",
        marginBottom: 12,
        textAlign: "right",
    },

    row: {
        flexDirection: "row-reverse",
        marginBottom: 7,
    },

    label: {
        fontSize: 16,
        fontWeight: "bold",
        marginLeft: 5,
    },

    value: {
        fontSize: 16,
        color: "#444444",
    },

    detailsText: {
        marginTop: 12,
        color: "#2563eb",
        fontWeight: "bold",
        textAlign: "center",
    },

});