import React from "react";
import { FlatList } from "react-native";
import MovieCard from "./MovieCard";

export default function Carousel({ data, onPress }) {
  return (
    <FlatList
      horizontal
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <MovieCard movie={item} onPress={() => onPress(item)} />
      )}
      showsHorizontalScrollIndicator={false}
    />
  );
}
