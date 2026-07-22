import React, { useCallback, useState } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

import { useFocusEffect } from "@react-navigation/native";

import { getShifts } from "../storage/StorageManager";

export default function HistoryScreen({ navigation }) {

    const [shifts, setShifts] = useState([]);

    useFocusEffect(

        useCallback(() => {

            loadShifts();

        }, [])

    );

    async function loadShifts() {

        const data = await getShifts();

        setShifts(data);

    }

    if (shifts.length === 0) {

        return (

            <View style={styles.emptyContainer}>

                <Text style={styles.emptyText}>
                    עדיין אין משמרות
                </Text>

            </View>

        );

    }

    return (

        <FlatList

            data={shifts}

            keyExtractor={(item, index) => index.toString()}

            renderItem={({ item }) => (

                <TouchableOpacity

                    style={styles.card}

                    onPress={() =>
                        navigation.navigate("ShiftDetails", {
                            shift: item,
                        })
                    }
                >

                    <Text style={styles.date}>
                        {item.date}
                    </Text>

                    <Text>
                        כניסה:
                        {" "}
                        {item.entry}
                    </Text>

                    <Text>
                        יציאה:
                        {" "}
                        {item.exit}
                    </Text>

                </TouchableOpacity>

            )}

        />

    );

}

const styles = StyleSheet.create({

    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    emptyText: {
        fontSize: 22,
        fontWeight: "bold",
    },

    card: {

        backgroundColor: "white",

        margin: 10,

        padding: 15,

        borderRadius: 12,

        elevation: 5,

    },

    date: {

        fontSize: 18,

        fontWeight: "bold",

        marginBottom: 8,

    },

});