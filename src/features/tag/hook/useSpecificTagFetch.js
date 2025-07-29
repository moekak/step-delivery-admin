import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";

export function useSpecificTagFetch(type){
      const id = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient()
      const {selectedTagId, setSendingTagData, setDeleteTag} = useTagCommonContext()


      // タグデータを取得する
      const fetchSpecificTag = async() =>{
            const response = await fetch(`${API_ENDPOINTS.GET_SPECIFIC_TAG}/${selectedTagId}`, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchSpecificTag,

            onError: (error)=>{
                  console.log(error);
            },
            onSuccess: (data)=>{
                  const tag = data.data

                  if(type === "edit"){
                        setSendingTagData(tag)
                  }else if(type === "delete"){
                        setDeleteTag(tag)
                  }
                  
            }
      })

      return {
            isPending,
            mutate,
      }

}