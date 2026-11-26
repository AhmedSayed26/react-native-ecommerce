import axios from "axios";
import { ACCESS_TOKEN_KEY, getAccessToken } from "../lib/tokenStorage";

export { ACCESS_TOKEN_KEY };

const client = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

client.interceptors.request.use(async (config) => {
  const token = await getAccessToken();

  if (token) {
    config.headers.token = token;
  }

  return config;
});

export default client;
