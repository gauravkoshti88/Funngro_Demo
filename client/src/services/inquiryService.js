import apiClient from "./apiClient.js";

export async function createInquiry(payload) {
  try {
    const response = await apiClient.post("/inquiries", payload);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || "Unable to connect to the server.";
    throw new Error(message);
  }
}
