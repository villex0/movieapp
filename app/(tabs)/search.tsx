import { searchMovies } from "@/api/tmdb";
import { MovieCard } from "@/components/MovieCard";
import { useRatings } from "@/hooks/useRatings";
import { useState } from "react";
import { ScrollView, Text, TextInput, View } from "react-native";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Hae kaikki käyttäjän arvosanat Firebasesta
  const ratings = useRatings();

  async function handleSearch(text: string) {
    setQuery(text);

    if (text.length < 2) {
      setResults([]);
      return;
    }

    const data = await searchMovies(text);
    setResults(data.results);
  }

  return (
    <View style={{ flex: 1, backgroundColor: "black", padding: 16 }}>
      <TextInput
        placeholder="Search movies..."
        placeholderTextColor="#666"
        value={query}
        onChangeText={handleSearch}
        style={{
          backgroundColor: "#222",
          color: "white",
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
        }}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {results.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            userRating={ratings[movie.id.toString()] ?? null} // ⭐ KORJAUS
          />
        ))}
      </ScrollView>

      {results.length === 0 && query.length >= 2 && (
        <Text style={{ color: "#777", marginTop: 20 }}>
          Ei tuloksia haulla "{query}"
        </Text>
      )}
    </View>
  );
}
