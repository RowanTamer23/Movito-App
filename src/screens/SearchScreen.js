import React, { useState } from "react";
import {
  View,
  TextInput,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { api } from "../services/api";
import MovieCard from "../components/MovieCard";

export default function SearchScreen({ navigation }) {
  const [results, setResults] = useState([]);
  const API_KEY = "8a7215c3d92f1bbb9a59da25d5c88763";

  const handleSearch = async (query) => {
    if (query.length < 3) return;
    try {
      const res = await api.get(
        `/search/movie?api_key=${API_KEY}&query=${query}`,
      );
      setResults(res.data.results);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        placeholder="Search movies..."
        placeholderTextColor="#888"
        style={styles.searchBar}
        onChangeText={handleSearch}
      />
      <FlatList
        data={results}
        numColumns={3}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ margin: 5 }}>
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate("Details", { movie: item })}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 10 },
  searchBar: {
    backgroundColor: "#222",
    color: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    marginTop: 10,
  },
});
