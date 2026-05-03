import { fetchTrendingMovies } from "@/api/tmdb";
import { FilmScroll } from "@/components/FilmScroll";
import { MovieCard } from "@/components/MovieCard";
import { useRatings } from "@/hooks/useRatings";
import { useEffect, useRef, useState } from "react";
import { Animated, Text, View } from "react-native";

export default function HomeScreen() {
  const [movies, setMovies] = useState([]);

  // Hae kaikki käyttäjän arvosanat Firebaseta
  const ratings = useRatings();

  // Scroll filmirullaa varten
  const scrollX = useRef(new Animated.Value(0)).current;

  async function loadTrending() {
    try {
      const data = await fetchTrendingMovies();
      console.log("TRENDING LENGTH:", data?.results?.length);
      setMovies(data.results || []);
    } catch (err) {
      console.log("TRENDING ERROR:", err);
    }
  }

  useEffect(() => {
    loadTrending();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "black" }}>
      <Text style={{ color: "white", fontSize: 20, margin: 16 }}>
        Trending Movies
      </Text>

      {/* filmirulla overlay */}
      <View style={{ position: "relative" }}>
        <Animated.FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 16, paddingTop: 40 }}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: true }
          )}
          scrollEventThrottle={16}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              userRating={ratings[item.id.toString()] ?? null}
            />
          )}
        />

        <View
          style={{
            position: "absolute",
            bottom: -190,
            left: 0,
            right: 0,
          }}
        >
          <FilmScroll scrollX={scrollX} />
        </View>
      </View>
    </View>
  );
}
