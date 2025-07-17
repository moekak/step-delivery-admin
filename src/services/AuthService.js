import axios from "axios"


export const checkAuth = async () =>{
      try{
            const token = localStorage.getItem('token');
            const response = await axios.get('https://step-api.tokyo/api/user', {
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


