import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { useStore } from "./src/store/useStore";
import { darkTheme, lightTheme } from "./src/theme/theme";

export default function App() {
  const theme = useStore((state) => state.theme);
  const navTheme = theme === "dark" ? darkTheme : lightTheme;

  return (
    <NavigationContainer theme={navTheme}>
      <AppNavigator />
    </NavigationContainer>
  );
}
