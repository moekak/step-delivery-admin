import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { useParams } from "react-router-dom";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";


export function useDeleteTag(){
      const {setSuccessMessage, setOpenModal, errorProcess, directToLogin, token} = useCommonContext()
      const {selectedTags, setTags, setIsTagDeleteSuccess,setOriginalTags,setIsSearching  } = useTagCommonContext()
      const {id} = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient(token)

      const destroyTag = async() =>{
            const response = await fetch(`${API_ENDPOINTS.DELETE_TAG}/${selectedTags.id}`, data)
            return response.data
      }

      const {isPending:isDeleting, mutate:mutateDestory, isSuccess} = useMutation({
            mutationFn: destroyTag,

            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  setIsSearching(false)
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