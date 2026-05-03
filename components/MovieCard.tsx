import { Movie } from "@/types/Movie";
import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

type Props = {
    movie: Movie;
    userRating: number | null; // ← lisätty
};

export function MovieCard({ movie, userRating }: Props) {
    return (
        <TouchableOpacity
            onPress={() =>
                router.push({
                    pathname: "/movie/[id]",
                    params: { id: movie.id.toString() },
                })
            }
            style={{ marginRight: 12 }}
        >
            <Image
                source={{
                    uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                }}
                style={{
                    width: 200,
                    height: 300,
                    borderRadius: 12,
                    marginTop: -10,
                    backgroundColor: "#222",
                }}
            />

            <Text
                numberOfLines={1}
                style={{ color: "white", marginTop: 6, width: 140 }}
            >
                {movie.title}
            </Text>

            {/* TMDB score + User score */}
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: 80,
                    marginTop: 2,
                }}
            >
                <Text style={{ color: "white", opacity: 0.7, fontSize: 12 }}>
                    {movie.vote_average === 0
                        ? "New★"
                        : `${movie.vote_average.toFixed(1)}⭐`}
                </Text>

                {/* Firebase user rating */}
                <Text style={{ color: "white", opacity: 0.7, fontSize: 12 }}>
                    ★ {userRating ?? "-"}
                </Text>
            </View>
        </TouchableOpacity>
    );
}
