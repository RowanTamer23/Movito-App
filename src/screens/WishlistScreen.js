import React from "react";
import { View, Text, FlatList, StyleSheet, SafeAreaView } from "react-native";
import { useStore } from "../store/useStore";
import MovieCard from "../components/MovieCard";
import { useTheme } from "@react-navigation/native";

export default function WishlistScreen({ navigation }) {
  const { wishlist } = useStore();
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.header, { color: colors.text }]}>My Wishlist</Text>
      {wishlist.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ color: "#888" }}>Your wishlist is empty.</Text>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <MovieCard
                movie={item}
                onPress={() => navigation.navigate("Details", { movie: item })}
              />
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 10 },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginVertical: 20,
    marginLeft: 10,
  },
  empty: { flex: 1, justifyContent: "center", alignItems: "center" },
  cardWrapper: { flex: 0.5, marginBottom: 20, alignItems: "center" },
});
