import axios from 'axios';

export const BASE_URL = 'https://youtube-v31.p.rapidapi.com';

const options = {
  params: {
    maxResults: 50,
  },
  headers: {
    'X-RapidAPI-Key': process.env.REACT_APP_RAPID_API_KEY,
    'X-RapidAPI-Host': 'youtube-v31.p.rapidapi.com',
  },
};

export const fetchFromAPI = async (url) => {
  if (!process.env.REACT_APP_RAPID_API_KEY) {
    throw new Error('ATUBE API key is not configured. Add RAPID_API_KEY to GitHub Actions secrets and rebuild.');
  }
  const { data } = await axios.get(`${BASE_URL}/${url}`, options);

  return data;
};
