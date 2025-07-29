import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "7df9069fea2b43b3985bc4cbea9fe284",
  },
});
