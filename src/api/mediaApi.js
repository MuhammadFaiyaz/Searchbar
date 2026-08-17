import axios from "axios";

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY

export async function fetchPhotos(query, per_page = 20) {
    const res = await axios.get("https://api.unsplash.com/search/photos", {
        params: { query, per_page },
        headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` }
    });
    return res.data
}

export async function fetchVideos(query, per_page = 10) {
    const res = await axios.get("https://api.pexels.com/videos/search", {
        params: { query, per_page },
        headers: { Authorization: `${PEXELS_KEY}` }
    });
    return res.data
}