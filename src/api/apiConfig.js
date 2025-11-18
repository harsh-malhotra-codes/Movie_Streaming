const apiConfig = {
  baseUrl: "https://api.themoviedb.org/3/",
  // You need to get a valid API key from: https://www.themoviedb.org/settings/api
  // Create an account, request an API key, and replace this value
  apiKey: process.env.REACT_APP_TMDB_API_KEY || "YOUR_API_KEY_HERE",
  originalImage: (imgPath) => `https://image.tmdb.org/t/p/original/${imgPath}`,
  w500Image: (imgPath) => `https://image.tmdb.org/t/p/w500/${imgPath}`,
};

export default apiConfig;
