import axios from "axios";

const API = axios.create({
  baseURL: "https://ecommercebe-2a4k.onrender.com/api",
});

export default API;