import axios from './axios'


const getWeatherByCity = async ( city ) => {
  const API_KEY = import.meta.env.VITE_WEATHER_API;
  const baseURL = './weather';
  try {
  const response = await axios.get(baseURL, {
    params: {
      q: city,
      appid: API_KEY,
      units: "metric",
    },
  });

  return response.data;

}catch(error){
  console.error(error);
  throw error;
  }
};

export default {
  getWeatherByCity,
};