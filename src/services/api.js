import axios from "axios";

const API_KEY = "8a7215c3d92f1bbb9a59da25d5c88763";

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});

export const getPopularMovies = async () => {
  const res = await api.get(`/movie/popular?api_key=${API_KEY}`);
  return res.data.results;
};

export const getMovieVideo = async (movieId) => {
  const res = await api.get(`/movie/${movieId}/videos?api_key=${API_KEY}`);
  return res.data.results.find(
    (v) => v.type === "Trailer" && v.site === "YouTube",
  );
};
