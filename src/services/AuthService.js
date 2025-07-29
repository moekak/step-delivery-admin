import axios from "axios"
import { API_ENDPOINTS } from "../config/config";


export const checkAuth = async () =>{
      try{
            const token = localStorage.getItem('token');
            const response = await axios.get(API_ENDPOINTS.AUTH_USER, {
                  headers: {
                        Authorization: `Bearer ${token}`
                  }
            });

            return response.data
      }catch(error){
            console.log(error);
            
            return null
      }
}


