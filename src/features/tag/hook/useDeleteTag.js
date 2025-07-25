import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { useParams } from "react-router-dom";


export function useDeleteTag(setShowTagDeleteModal){
      const token = localStorage.getItem('token');
      const {setErrors, setDeleteTag, selectedTagId, setSuccessMsg, tags, setTags, setIsTagDeleteSuccess, setTotalTagsCount, totalTagsCount} = useTagCommonContext()
      const newErrors = [] 
      const id = useParams()
      const data = {"account_id": id}

      const destroyTag = async() =>{
            const response = await axios.post(
                  `https://step-api.tokyo/api/delete/tag/${selectedTagId}`,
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
                  setIsTagDeleteSuccess(true)
                  const formattedTags = Object.entries(tags).reduce((accumulator, current)=>{
                        accumulator.push(...current[1])
                        return accumulator
                  }, [])

                  const targetTag = formattedTags.find((tag)=> tag.id == data.data)
                  console.log(targetTag);
                  

                  setTags(prev => {
                        const updated = { ...prev };
                        const targetFolder = targetTag["tag_folder_name"]
                        updated[targetFolder] = updated[targetFolder].filter(tag=> tag.id !== targetTag["id"]);

                        if(updated[targetFolder].length === 0){
                              delete updated[targetFolder] 
                        }
                        

                        return updated;
                  });
                  

                  setSuccessMsg(data.message)
                  setDeleteTag(data.data)
                  setShowTagDeleteModal(false)

                  setTimeout(() => {
                        setIsTagDeleteSuccess(false)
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