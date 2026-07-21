import React, { useState } from "react";
import {
  View,
  Text,
} from "react-native";

import LoginScreen from "./screens/LoginScreen";

export default function App() {

  const [logged, setLogged] = useState(false);

  if (!logged) {
    return (
        <LoginScreen
            onLogin={() => setLogged(true)}
        />
    );
  }

  return (
      <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
      >
        <Text>ברוך הבא למערכת</Text>
      </View>
  );
}