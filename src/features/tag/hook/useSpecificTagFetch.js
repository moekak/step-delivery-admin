import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";

export function useSpecificTagFetch(type){
      const {id} = useParams()
      const data = {"account_id": id}
      const {selectedTagId, setSendingTagData, setDeleteTag, setTagLength, setDescriptionLength, setIsSearching } = useTagCommonContext()
      const {setIsFetchError, setOpenModal,directToLogin, token} = useCommonContext()
      const {fetch} = apiClient(token)

      // タグデータを取得する
      const fetchSpecificTag = async() =>{
            const response = await fetch(`${API_ENDPOINTS.GET_SPECIFIC_TAG}/${selectedTagId}`, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchSpecificTag,

            onError: (error)=>{
                  directToLogin(error, id)
                  setOpenModal(false)
                  setIsFetchError(true)
                  
            },
            onSuccess: (data)=>{
                  const tag = data.data

                  setIsSearching(false)
                  if(type === "edit"){
                        setSendingTagData(tag)
                        setTagLength(tag.tag_name.length)
                        setDescriptionLength(tag.description.length)
                  }else if(type === "delete"){
                        setDeleteTag(tag)
                  }
                  setIsFetchError(false) 
            }
      })

      return {
            isPending,
            mutate,
      }

}