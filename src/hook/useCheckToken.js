import { useEffect, useState } from "react";
import axios from "axios";
import { API_ENDPOINTS } from "../config/config";

function useCheckToken() {
      const [user, setUser] = useState(null);
      const [error, setError] = useState(null);

      useEffect(() => {
            const getToken = () => {
                  return localStorage.getItem("token");
            };

            const fetchUser = async () => {
                  try {
                        const response = await axios.get(API_ENDPOINTS.AUTH_USER, {
                              headers: {
                                    Authorization: `Bearer ${getToken()}`,
                              },
                        });
                        setUser(response.data);
                  } catch (err) {
                        setUser(null)
                        console.log(err);
                        setError(err);
                  }
            };

            fetchUser();
      }, []);

      return { user, error };
}

export default useCheckToken;
