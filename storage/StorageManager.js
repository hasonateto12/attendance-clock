import AsyncStorage from "@react-native-async-storage/async-storage";

const LOGIN_KEY = "LOGIN";
const SHIFTS_KEY = "SHIFTS";

export async function saveLogin() {
    await AsyncStorage.setItem(LOGIN_KEY, "true");
}

export async function removeLogin() {
    await AsyncStorage.removeItem(LOGIN_KEY);
}

export async function isLogged() {
    const value = await AsyncStorage.getItem(LOGIN_KEY);
    return value === "true";
}

export async function getShifts() {
    const data = await AsyncStorage.getItem(SHIFTS_KEY);

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}

export async function saveShifts(shifts) {
    await AsyncStorage.setItem(
        SHIFTS_KEY,
        JSON.stringify(shifts)
    );
}


const USER_KEY = "USER";

export async function getUser() {

    const data = await AsyncStorage.getItem(USER_KEY);

    if (data === null) {

        const user = {

            username: "kinneret",

            password: "1234",

            image: null,

        };

        await AsyncStorage.setItem(
            USER_KEY,
            JSON.stringify(user)
        );

        return user;
    }

    return JSON.parse(data);
}

export async function saveUser(user) {

    await AsyncStorage.setItem(

        USER_KEY,

        JSON.stringify(user)

    );

}