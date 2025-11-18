const apiConfig = {
  baseUrl: "https://api.themoviedb.org/3/",
  apiKey: "68383b39589e053175dc1abbc6913c57",
  originalImage: (imgPath) => `https://image.tmdb.org/t/p/original/${imgPath}`,
  w500Image: (imgPath) => `https://image.tmdb.org/t/p/w500/${imgPath}`,
};

export default apiConfig;
