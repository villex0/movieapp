// firebase/getRating.ts
import { get, ref } from "firebase/database";
import { realtimeDb } from "./firebaseConfig";

export async function getRating(movieId: string) {
    const snapshot = await get(ref(realtimeDb, `ratings/${movieId}`));

    if (snapshot.exists()) {
        const data = snapshot.val();
        return data.rating ?? null;
    }

    return null;
}
