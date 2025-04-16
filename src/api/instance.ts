import { apiUrl } from "@/constants/URLs";
import axios from "axios";

export const instance = axios.create({
  baseURL: apiUrl,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});
