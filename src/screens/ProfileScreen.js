import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Switch } from "react-native";
import { useStore } from "../store/useStore";
import { useTheme } from "@react-navigation/native";

export default function ProfileScreen() {
  const { theme, toggleTheme, favorites } = useStore();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.avatar} />
      <Text style={[styles.name, { color: colors.text }]}>
        Movie Enthusiast
      </Text>

      <View style={styles.statsRow}>
        <Text style={{ color: "#888" }}>{favorites.length} Favorites</Text>
      </View>

      <View style={styles.settingItem}>
        <Text style={{ color: colors.text, fontSize: 18 }}>Dark Mode</Text>
        <Switch
          value={theme === "dark"}
          onValueChange={toggleTheme}
          trackColor={{ true: "#E9C46A" }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", paddingTop: 60 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E9C46A",
    marginBottom: 20,
  },
  name: { fontSize: 22, fontWeight: "bold" },
  statsRow: { marginVertical: 20 },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginTop: 40,
    alignItems: "center",
  },
});
