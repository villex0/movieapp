import { fetchMovieById } from "@/api/tmdb";
import { MovieCard } from "@/components/MovieCard";
import { useRatings } from "@/hooks/useRatings";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function Reviews() {
  const ratings = useRatings(); // { "12345": 8, "67890": 10 }
  const [movies, setMovies] = useState([]);

  // Laske keskiarvo
  const ratingValues = Object.values(ratings);
  const average =
    ratingValues.length > 0
      ? (ratingValues.reduce((a, b) => a + b, 0) / ratingValues.length).toFixed(1)
      : null;

  useEffect(() => {
    async function loadReviewedMovies() {
      const movieIds = Object.keys(ratings);

      const fetchedMovies = [];

      for (const id of movieIds) {
        const movie = await fetchMovieById(id);
        fetchedMovies.push(movie);
      }

      setMovies(fetchedMovies);
    }

    if (Object.keys(ratings).length > 0) {
      loadReviewedMovies();
    }
  }, [ratings]);

  return (
    <View style={{ flex: 1, backgroundColor: "black", padding: 16 }}>
      {/* Keskiarvo  */}
      <Text style={{ color: "white", fontSize: 20, marginBottom: 16 }}>
        Arvostelujen keskiarvo:{" "}
        {average ? `${average}⭐` : "Ei arvosteluja vielä"}
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            userRating={ratings[movie.id.toString()] ?? null}
          />
        ))}
      </ScrollView>

      {movies.length === 0 && (
        <Text style={{ color: "#777", marginTop: 20 }}>
          Ei vielä arvosteltuja elokuvia
        </Text>
      )}
    </View>
  );
}
