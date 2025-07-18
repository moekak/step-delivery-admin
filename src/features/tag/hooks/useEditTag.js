import { useMutation } from "@tanstack/react-query";
import axios from "axios";

import { useTagCommonContext } from "../context/TagCommonContext";
import { useTagEditContext } from "../context/TagEditContext";

export function useEditTag(){
      const token = localStorage.getItem('token');
      const {sendingTagData, setSendingTagData, setErrors, setSuccessMsg } = useTagCommonContext()
      const {selectedTagId} = useTagEditContext()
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
                  const errorMessages= error["response"]["data"]["errors"]

                  for(const errorMessage in errorMessages){
                        newErrors.push(errorMessages[errorMessage][0])
                  }
                  
                  setErrors(newErrors)

            },
            onSuccess: (data)=>{
                  console.log(data);
                  
                  setSuccessMsg(data.message)
                  setSendingTagData([])
                  setTimeout(() => {
                        setSuccessMsg("")
                  }, 3000);
                  setErrors([])  
            }
      })


      return {
            editTag,
            isEditing,
      }
}