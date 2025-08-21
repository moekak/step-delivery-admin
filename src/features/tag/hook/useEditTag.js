import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useParams } from "react-router-dom";

export function useEditTag(){
      const {setErrors, setSuccessMessage, setOpenModal, errorProcess, directToLogin, token } = useCommonContext()
      const {setSendingTagData, selectedTags, setTags, setIsTagEditSuccess,setOriginalTags,setIsSearching  } = useTagCommonContext()
      const {id} = useParams()
      const {fetch} = apiClient(token)
      // タグを編集する
      const submitTag= async(data) =>{
            setErrors([])
            const response = await fetch(`${API_ENDPOINTS.UPDATE_TAG}/${selectedTags.id}`, data)
            return response.data
      }

      const {isPending: isEditing, mutate: editTag} = useMutation({
            mutationFn: submitTag,

            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  const newTags = data.data
                  setIsSearching(false)
                  setOpenModal(false)
                  setIsTagEditSuccess(true)
                  setTags(newTags)
                  setOriginalTags(newTags)

                  setSuccessMessage(data.message)
                  setSendingTagData([])
                  setTimeout(() => {
                        setSuccessMessage("")
                        setIsTagEditSuccess(false)
                  }, 3000);
                  setErrors([])  
            }
      })


      return {
            editTag,
            isEditing,
      }
}