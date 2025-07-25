import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";

export function useEditTag(setShowTagEditModal){
      const token = localStorage.getItem('token');
      const {sendingTagData, setSendingTagData, setErrors, setSuccessMsg, selectedTagId, setTags, tags, setIsTagEditSuccess } = useTagCommonContext()
      const newErrors = [] 

      // 新規タグを作成する
      const submitTag= async() =>{
            setErrors([])
            const response = await axios.post(
                  `https://step-api.tokyo/api/update/tag/${selectedTagId}`,
                  sendingTagData,
                  {
                        headers: {
                        Authorization: token ? `Bearer ${token}` : '',
                        'Content-Type': 'application/json',
                        },
                  }
            );

            return response.data
      }

      const {isPending: isEditing, mutate: editTag} = useMutation({
            mutationFn: submitTag,

            onError: (error)=>{
                  console.log(error);
                  const errorMessages= error["response"]["data"]["error"]["details"]

                  for(const errorMessage in errorMessages){
                        newErrors.push(errorMessages[errorMessage][0])
                  }
                  setErrors(newErrors)

            },
            onSuccess: (data)=>{
                  setShowTagEditModal(false)
                  setIsTagEditSuccess(true)
                  const updatedTag = data.data

                  const formattedTags = Object.entries(tags).reduce((accumulator, current)=>{
                        accumulator.push(...current[1])
                        return accumulator
                  }, [])

                  const targetTag = formattedTags.find((tag)=> tag.id == updatedTag.id)

                  setTags(prev => {
                        const updated = { ...prev };
                        const previousTagFolder = sendingTagData.tag_folder_name
                        const newTagFolder = updatedTag["tag_folder_name"]
                        updated[previousTagFolder] = updated[previousTagFolder].filter(tag=> tag.id !== targetTag["id"]);
                        updated[newTagFolder] = [...updated[newTagFolder], updatedTag];

                        return updated;
                  });

                  setSuccessMsg(data.message)
                  setSendingTagData([])
                  setTimeout(() => {
                        setSuccessMsg("")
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