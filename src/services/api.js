const API_URL = "https://api.freeapi.app/api/v1/public/randomjokes";

export const fetchJokes = async () => {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();

    // ✅ return full array
    return Array.isArray(json?.data?.data) ? json.data?.data : [];
  } catch (err) {
    console.error(err);
    return [];
  }
};
