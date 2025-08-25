import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";


export function useDeleteTagFolder(){
      const {setSuccessMessage,setOpenModal, errorProcess, directToLogin, token} = useCommonContext()
      const {selectedTags,setTags, setSelectedTags, setIsTagFolderDeleteSuccess, setOriginalTags, setIsSearching } = useTagCommonContext()
      const {id} = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient(token)

      
      const destroyTag = async() =>{
            const response = await fetch(`${API_ENDPOINTS.DELETE_TAG_FOLDER}/${selectedTags.tag_folder_id}`, data)
            return response.data
      }

      const {isPending:isDeleting, mutate:mutateDestory, isSuccess} = useMutation({
            mutationFn: destroyTag,

            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  const newTags = data.data
                  
                  setIsSearching(false)
                  setIsTagFolderDeleteSuccess(true)
                  setOpenModal(false)
                  setTags(newTags)
                  setOriginalTags(newTags)
                  setSuccessMessage(data.message)
                  setSelectedTags("")

                  setTimeout(() => {
                        setIsTagFolderDeleteSuccess(false)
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