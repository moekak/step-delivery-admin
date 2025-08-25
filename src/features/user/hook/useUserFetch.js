import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useUserContext } from "../context/UserContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";

export function useUserFetch(){
      const {id} = useParams()
      const data = {"account_id": id}
      const {setUsers, setOriginalUsers, setAdcodes} = useUserContext()
      const {setIsFetchError, directToLogin, token} = useCommonContext()
      const {fetch} = apiClient(token)

      // ユーザー一覧を取得する
      const fetchUsers = async() =>{
            const response = await fetch(API_ENDPOINTS.GET_USERS, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchUsers,

            onError: (error)=>{
                  directToLogin(error, id)
                  setIsFetchError(true)
            },
            onSuccess: (data)=>{
                  const users = data.data.users
                  const adCodes = data.data.adCode

                  console.log(data.data)
                  setIsFetchError(false)
                  setOriginalUsers(users)
                  setUsers(users)    
                  setAdcodes(adCodes)
            }
      })

      return {
            isPending,
            mutate,
      }

}