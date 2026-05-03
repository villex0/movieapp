// firebase/saveRating.ts
import { ref, set } from "firebase/database";
import { realtimeDb } from "./firebaseConfig";

export async function saveRating(movieId: string, rating: number) {
    await set(ref(realtimeDb, `ratings/${movieId}`), {
        rating,
        updatedAt: Date.now(),
    });
}
