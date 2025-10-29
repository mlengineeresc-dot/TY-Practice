import axios from "axios";
let baseURL = "https://jsonplaceholder.typicode.com/users";
export const api = axios.create({
  baseURL: baseURL,
  timeout: 2000,
});
