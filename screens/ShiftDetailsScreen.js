import React from "react";
import {
    View,
    Text,
    Button,
    StyleSheet,
} from "react-native";

export default function ShiftDetailsScreen({
                                               navigation,
                                               route,
                                           }) {

    const { shift } = route.params;

    return (

        <View style={styles.container}>

            <Text style={styles.title}>
                פרטי משמרת
            </Text>

            <Text>
                תאריך:
                {" "}
                {shift.date}
            </Text>

            <Text>
                כניסה:
                {" "}
                {shift.entry}
            </Text>

            <Text>
                יציאה:
                {" "}
                {shift.exit}
            </Text>

            <Text>
                משך:
                {" "}
                {shift.duration}
            </Text>

            <Button

                title="חזור"

                onPress={() =>
                    navigation.goBack()
                }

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

        fontSize: 30,

        fontWeight: "bold",

        marginBottom: 30,

    },

});