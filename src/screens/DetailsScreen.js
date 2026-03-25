import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useStore } from "../store/useStore";
import YoutubePlayer from "react-native-youtube-iframe";
import { getMovieVideo } from "../services/api";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function DetailsScreen({ route, navigation }) {
  const { movie } = route.params;
  const insets = useSafeAreaInsets(); // Get dynamic padding for notches/islands
  const { addFavorite, favorites, addToWishlist, wishlist } = useStore();
  const [videoKey, setVideoKey] = useState(null);

  useEffect(() => {
    getMovieVideo(movie.id).then((video) => setVideoKey(video?.key));
  }, [movie.id]);

  const isFav = favorites.some((m) => m.id === movie.id);
  const isWish = wishlist.some((m) => m.id === movie.id);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.backIcon, { top: insets.top + 10 }]}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={28} color="#E9C46A" />
      </TouchableOpacity>

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
      >
        <View style={styles.videoHeader}>
          {videoKey ? (
            <YoutubePlayer height={250} play={true} videoId={videoKey} />
          ) : (
            <View style={styles.loaderContainer}>
              <ActivityIndicator color="#E9C46A" />
              <Text style={{ color: "#fff", marginTop: 10 }}>
                Loading Trailer...
              </Text>
            </View>
          )}
        </View>


        <View style={styles.content}>
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.overview}>{movie.overview}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.actionBtn, isFav && styles.activeBtn]}
              onPress={() => addFavorite(movie)}
            >
              <Text style={[styles.btnText, isFav && { color: "#000" }]}>
                {isFav ? "❤ Favorited" : "❤ Add Favorite"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, isWish && styles.activeBtn]}
              onPress={() => addToWishlist(movie)}
            >
              <Text style={[styles.btnText, isWish && { color: "#000" }]}>
                {isWish ? "✓ In Wishlist" : "+ Wishlist"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  videoHeader: { width: "100%", height: 250 },
  loaderContainer: {
    height: 250,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: {
    position: "absolute",
    left: 15,
    zIndex: 10, // Keep above video
    backgroundColor: "rgba(0,0,0,0.5)", // Circle background for visibility
    padding: 8,
    borderRadius: 25,
  },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  overview: { color: "#ccc", lineHeight: 22, fontSize: 15, marginBottom: 25 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between" },
  actionBtn: {
    flex: 0.48,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9C46A",
    alignItems: "center",
    justifyContent: "center",
  },
  activeBtn: { backgroundColor: "#E9C46A" },
  btnText: { color: "#fff", fontWeight: "bold" },
});
