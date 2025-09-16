import axios from "axios";

export default axios.create({
  baseURL: "/api/"
});

export const dbInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL
});
