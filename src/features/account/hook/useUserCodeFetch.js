import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useUserContext } from "../../user/context/UserContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useAccountContext } from "../context/useAccount";

export function useUserCodeFetch(){
      const {id} = useParams()
      const data = {"account_id": id}
      const {setIsFetchError, directToLogin, token} = useCommonContext()
      const {fetch} = apiClient(token)
      const {setPrefix, setIsNewPrefix} = useAccountContext()


      // ユーザー一覧を取得する
      const fetchUsers = async() =>{
            const response = await fetch(API_ENDPOINTS.GET_PREFIX, data)
            return response.data
      }

      const {isPending: isFetching, mutate: fetchPrefix} = useMutation({
            mutationFn: fetchUsers,

            onError: (error)=>{
                  directToLogin(error, id)
                  setIsFetchError(true)
            },
            onSuccess: (data)=>{
                  setIsFetchError(false)
                  if(!data.data){
                        setIsNewPrefix(true)
                        return
                  }
                  
                  const prefix = data.data.chat_user_code_prefix.prefix
                  const prefixId = data.data.chat_users_code_prefix_id
                  setIsNewPrefix(false)
                  setPrefix({account_id: id, prefix: prefix, prefixId:prefixId})
            }
      })

      return {
            isFetching,
            fetchPrefix,
      }

}