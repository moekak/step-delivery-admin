import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";

export function useSpecificTagFetch(type){
      const id = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient()
      const {selectedTagId, setSendingTagData, setDeleteTag, setTagLength, setDescriptionLength} = useTagCommonContext()
      const {setIsFetchError, setOpenModal} = useCommonContext()


      // タグデータを取得する
      const fetchSpecificTag = async() =>{
            const response = await fetch(`${API_ENDPOINTS.GET_SPECIFIC_TAG}/${selectedTagId}`, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchSpecificTag,

            onError: (error)=>{
                  setOpenModal(false)
                  console.log(error);
                  setIsFetchError(true)
                  
            },
            onSuccess: (data)=>{
                  const tag = data.data

                  console.log(tag);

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