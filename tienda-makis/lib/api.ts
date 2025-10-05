import axios from "axios";

const API_BASE = "https://jiql4i2xy4.execute-api.us-east-1.amazonaws.com/prod";

export const getMakis = async () => {
  const res = await axios.get(`${API_BASE}/api/makis`);
  return res.data;
};