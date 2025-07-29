import axios from "axios";

export function apiClient() {
      const fetch = async (url, data = {}) => {
            const token = localStorage.getItem("token");

            const response = await axios.post(url, data, {
                  headers: {
                  Authorization: token ? `Bearer ${token}` : "",
                  "Content-Type": "application/json",
                  },
            });

            return response;
      };

      return { fetch };
}