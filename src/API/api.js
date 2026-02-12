import axios from "axios";

const API = axios.create({
  baseURL: "https://potterapi-fedeperin.vercel.app/en",
});

export default API;
