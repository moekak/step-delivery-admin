import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { useParams } from "react-router-dom";
import { useEffect } from "react";


export function useDeleteTagFolder(setShowFolderDeleteModal){
      const token = localStorage.getItem('token');
      const {setErrors, selectedTagId, setSuccessMsg, setTags, setSelectedTagId, setIsTagFolderDeleteSuccess, tags,setTotalTagsCount } = useTagCommonContext()
      const newErrors = [] 
      const id = useParams()
      const data = {"account_id": id}

      const destroyTag = async() =>{
            const response = await axios.post(
                  `https://step-api.tokyo/api/delete/tag/folder/${selectedTagId}`,
                  data,
                  {
                        headers: {
                        Authorization: token ? `Bearer ${token}` : '',
                        'Content-Type': 'application/json',
                        },
                  }
            );

            return response.data
      }

      const {isPending:isDeleting, mutate:mutateDestory, isSuccess} = useMutation({
            mutationFn: destroyTag,

            onError: (error)=>{
                  console.log(error);
                  const errorMessages= error["response"]["data"]["errors"]
                  for(const errorMessage in errorMessages){
                        newErrors.push(errorMessages[errorMessage][0])
                  }
                  
                  setErrors(newErrors)
            },
            onSuccess: (data)=>{
                  setIsTagFolderDeleteSuccess(true)
                  setShowFolderDeleteModal(false)
                  const deletedTagFolder = data.data
                  setTags(prev => {
                        const updated = { ...prev };
                        delete updated[deletedTagFolder]
                        return updated;
                  });
                  

                  setSuccessMsg(data.message)
                  setSelectedTagId("")

                  setTimeout(() => {
                        setIsTagFolderDeleteSuccess(false)
                        setSuccessMsg("")
                  }, 3000);
            }
      })



      return {
            mutateDestory,
            isDeleting,
            isSuccess
      }
}