import { realtimeDb } from "@/firebase/firebaseConfig";
import { onValue, ref } from "firebase/database";
import { useEffect, useState } from "react";

export function useRatings() {
    const [ratings, setRatings] = useState<{ [key: string]: number }>({});

    useEffect(() => {
        const ratingsRef = ref(realtimeDb, "ratings");

        const unsubscribe = onValue(ratingsRef, (snapshot) => {
            const data = snapshot.val() || {};

            // Muutetaan muotoon { movieId: rating }
            const formatted: { [key: string]: number } = {};
            Object.keys(data).forEach((movieId) => {
                formatted[movieId] = data[movieId].rating;
            });

            setRatings(formatted);
        });

        return () => unsubscribe();
    }, []);

    return ratings;
}
