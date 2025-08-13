import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useUserContext } from "../../user/context/UserContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useAccountContext } from "../context/useAccount";

export function useLiffFetch(){
      const {id}= useParams()
      const data = {"account_id": id}
      const {setLiff, setIsNewLiff} = useAccountContext()
      const {setIsFetchError, directToLogin, token} = useCommonContext()
      const {fetch} = apiClient(token)


      // ユーザー一覧を取得する
      const fetchLiff = async() =>{
            const response = await fetch(API_ENDPOINTS.GET_LIFF, data)
            return response.data
      }

      const {isPending: isLiffFetching, mutate: fetchLiffFn} = useMutation({
            mutationFn: fetchLiff,

            onError: (error)=>{
                  directToLogin(error, id)
                  setIsFetchError(true)
            },
            onSuccess: (data)=>{
                  console.log(data);
                  const liff = data.data.liff_id
                  
                  if(data.data.length == 0){
                        setIsNewLiff(true)
                        return
                  }
                  
                  setIsNewLiff(false)
                  setLiff({account_id: id, liff_id: liff})
            }
      })

      return {
            isLiffFetching,
            fetchLiffFn,
      }

}