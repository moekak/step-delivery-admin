import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";

export function useTagFetch(type = null){
      const {id} = useParams()
      const data = {"account_id": id}
      const {setTags, setOriginalTags, setIsSearching } = useTagCommonContext()
      const {setIsFetchError, directToLogin, token} = useCommonContext()
      const URL = type === "byFolder" ? API_ENDPOINTS.GET_TAGS_BY_FOLDER : API_ENDPOINTS.GET_TAGS
      const {fetch} = apiClient(token)

      
      // タグデータ覧を取得する
      const fetchTagsByAccount = async() =>{
            const response = await fetch(URL, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchTagsByAccount,

            onError: (error)=>{
                  directToLogin(error, id)
                  setIsFetchError(true)
            },
            
            onSuccess: (data)=>{
                  console.log(data);
                  
                  setIsSearching(false)
                  const tags = data.data
                  setIsFetchError(false)
                  setOriginalTags(tags)
                  setTags(tags)   
            }
      })

      return {
            isPending,
            mutate
      }

}