import axios from "axios";
let baseURL = "http://localhost:8000";
export const api = axios.create({
  baseURL: baseURL,
});


