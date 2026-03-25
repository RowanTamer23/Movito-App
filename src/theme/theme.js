import { DefaultTheme, DarkTheme } from "@react-navigation/native";

const sharedColors = {
  primary: "#E9C46A", // The Gold color from the "Details" button
  accent: "#2A9D8F",
};

export const darkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    ...sharedColors,
    background: "#000",
    card: "#121212",
    text: "#FFFFFF",
    border: "#272729",
  },
};

export const lightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...sharedColors,
    background: "#FFFFFF",
    card: "#F2F2F2",
    text: "#000000",
    border: "#D8D8D8",
  },
};
