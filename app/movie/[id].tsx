import { fetchMovieDetails } from "@/api/tmdb";
import { realtimeDb } from "@/firebase/firebaseConfig";
import { getRating } from "@/firebase/getRating";
import { Stack, useLocalSearchParams } from "expo-router";
import { ref, remove, set } from "firebase/database";
import { useEffect, useState } from "react";
import {
    Image,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type MovieDetailsType = {
    title: string;
    overview: string;
    release_date: string;
    vote_average: number;
    backdrop_path: string | null;
    poster_path: string | null;
};


export default function MovieDetails() {
    const { id } = useLocalSearchParams();
    const movieId = id.toString();

    const [movie, setMovie] = useState(null);
    const [userRating, setUserRating] = useState<number | null>(null);
    const [saved, setSaved] = useState(false);

    async function loadMovie() {
        const data = await fetchMovieDetails(movieId);
        setMovie(data);
    }

    async function deleteRating() {
        try {
            await remove(ref(realtimeDb, `ratings/${movieId}`));
            setUserRating(null);
            setSaved(false);
        } catch (err) {
            console.log(" Delete error:", err);
        }
    }

    async function fetchUserRating() {
        const rating = await getRating(movieId);
        setUserRating(rating);
    }

    async function saveRating() {
        if (userRating === null) return;

        setSaved(false);

        await set(ref(realtimeDb, `ratings/${movieId}`), {
            rating: userRating,
        });

        setSaved(true);
    }

    useEffect(() => {
        loadMovie();
        fetchUserRating();
    }, []);

    if (!movie) {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: "black",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Text style={{ color: "white" }}>Loading...</Text>
            </View>
        );
    }

    // BACKDROP URL
    const backdropUrl = `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`;

    return (
        <>
            <Stack.Screen
                options={{
                    title: "Overview",
                }}
            />

            {/* BLURRATTU TAUSTA */}
            <ImageBackground
                source={{ uri: backdropUrl }}
                blurRadius={40} // blur (20–60)
                style={{ flex: 1 }}
                resizeMode="cover"
            >
                {/* OVERLAY */}
                <View
                    style={{
                        ...StyleSheet.absoluteFillObject,
                        backgroundColor: "rgba(0,0,0,0.55)", // tummuus 
                    }}
                />

                <ScrollView style={{ flex: 1 }}>

                    {/* KANSIKUVA*/}
                    <View
                        style={{
                            alignItems: "center",
                            marginTop: 20,
                        }}
                    >
                        <View
                            style={{
                                width: "90%",
                                borderRadius: 12,

                                // VARJO 
                                shadowColor: "#ffffffd2",
                                shadowOffset: { width: 0, height: 6 },
                                elevation: 15,
                            }}
                        >
                            <Image
                                source={{
                                    uri: `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`,
                                }}
                                style={{
                                    width: "100%",
                                    height: 220,
                                    borderRadius: 12,
                                    resizeMode: "cover",
                                }}
                            />
                        </View>
                    </View>

                    <View style={{ padding: 16 }}>
                        <Text
                            style={{
                                color: "white",
                                fontSize: 28,
                                fontWeight: "bold",
                            }}
                        >
                            {movie.title} ({movie.release_date?.slice(0, 4)})
                        </Text>

                        {/* TMDB score + Your rating */}
                        <View style={{ flexDirection: "row", gap: 20, marginTop: 6 }}>
                            <Text
                                style={{
                                    color: "white",
                                    opacity: 0.7,
                                    fontSize: 16,
                                }}
                            >
                                ⭐ {movie.vote_average.toFixed(1)}
                            </Text>

                            <Text
                                style={{
                                    color: "white",
                                    opacity: 0.7,
                                    fontSize: 16,
                                }}
                            >
                                Your rating: ★{userRating ?? "-"}
                            </Text>
                        </View>

                        <Text
                            style={{
                                color: "white",
                                marginTop: 16,
                                lineHeight: 22,
                            }}
                        >
                            {movie.overview}
                        </Text>


                        {/* RATING UI 1–10 tähteä */}
                        <Text
                            style={{
                                color: "white",
                                fontSize: 20,
                                marginTop: 30,
                                marginBottom: 10,
                            }}
                        >
                            Rate (1–10)
                        </Text>

                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "center",
                                marginBottom: 10,
                            }}
                        >
                            {[...Array(10)].map((_, index) => {
                                const value = index + 1;
                                const isActive =
                                    userRating !== null && value <= userRating;

                                return (
                                    <TouchableOpacity
                                        key={value}
                                        onPress={() => {
                                            setUserRating(value);
                                            setSaved(false);
                                        }}
                                        style={{ marginHorizontal: 3 }}
                                    >
                                        <Text
                                            style={{
                                                fontSize: 26,
                                                color: isActive ? "gold" : "gray", //onko tähti aktiivinen gold/harmaa
                                            }}
                                        >
                                            ★
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        {/* remove rating ja rating nappulat */}
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "center",
                                alignItems: "center",
                                marginTop: 10,
                                gap: 12,
                            }}
                        >
                            {/* Poista rating nappu*/}
                            <TouchableOpacity
                                onPress={deleteRating}
                                style={{
                                    backgroundColor: "#552222",
                                    paddingVertical: 10,
                                    paddingHorizontal: 16,
                                    borderRadius: 8,
                                }}
                            >
                                <Text style={{ color: "white", fontSize: 16 }}>
                                    Remove rating
                                </Text>
                            </TouchableOpacity>

                            {/* Rating nappula */}
                            <TouchableOpacity
                                onPress={saveRating}
                                disabled={userRating === null}
                                style={{
                                    backgroundColor:
                                        userRating === null ? "#333" : "#444",
                                    paddingVertical: 10,
                                    paddingHorizontal: 20,
                                    borderRadius: 8,
                                }}
                            >
                                <Text style={{ color: "white", fontSize: 18 }}>
                                    Rate
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {saved && (
                            <Text
                                style={{
                                    color: "lightgreen",
                                    marginTop: 10,
                                    textAlign: "center",
                                }}
                            >
                                Rating Saved!
                            </Text>
                        )}
                    </View>
                </ScrollView>
            </ImageBackground>
        </>
    );
}
