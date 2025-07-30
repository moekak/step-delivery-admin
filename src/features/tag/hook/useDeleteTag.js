import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { useParams } from "react-router-dom";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";


export function useDeleteTag(){
      const {setErrors, setSuccessMessage, setOpenModal, errorProcess} = useCommonContext()
      const {setDeleteTag, selectedTagId,  tags, setTags, setIsTagDeleteSuccess,setOriginalTags } = useTagCommonContext()
      const id = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient()

      const destroyTag = async() =>{
            const response = await fetch(`${API_ENDPOINTS.DELETE_TAG}/${selectedTagId}`, data)
            return response.data
      }

      const {isPending:isDeleting, mutate:mutateDestory, isSuccess} = useMutation({
            mutationFn: destroyTag,

            onError: (error)=>{
                  errorProcess(error)
            },
            onSuccess: (data)=>{

                  console.log(data.data);
                  const newTags = data.data
                  setTags(newTags)
                  setOriginalTags(newTags)
                  
                  setIsTagDeleteSuccess(true)
                  setSuccessMessage(data.message)
                  setOpenModal(false)

                  setTimeout(() => {
                        setIsTagDeleteSuccess(false)
                        setSuccessMessage("")
                  }, 3000);
            }
      })



      return {
            mutateDestory,
            isDeleting,
            isSuccess
      }
}