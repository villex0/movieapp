// api/tmdb.ts

const TMDB_ACCESS_TOKEN = process.env.EXPO_PUBLIC_TMDB_ACCESS_TOKEN;

export async function fetchTrendingMovies() {
    const res = await fetch("https://api.themoviedb.org/3/trending/movie/day", {
        headers: {
            Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
        },
    });

    return res.json();
}

export async function searchMovies(query: string) {
    const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`,
        {
            headers: {
                Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
                accept: "application/json",
            },
        }
    );

    return res.json();
}

// 🔥 Reviews.tsx käyttää tätä
export async function fetchMovieById(id: string | number) {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`, {
        headers: {
            Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
        },
    });

    return res.json();
}

// 🔥 MovieDetails.tsx käyttää tätä
export async function fetchMovieDetails(id: string | number) {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`, {
        headers: {
            Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
            accept: "application/json",
        },
    });

    return res.json();
}
