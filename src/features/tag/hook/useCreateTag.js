import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";

export function useCreateTag(){
      const token = localStorage.getItem('token');
      const {setCreateSuccessMsg, setErrors, setTotalTagsCount,totalTagsCount} = useTagCommonContext()
      const {setSendingTagData, setTags, tags} = useTagCommonContext()
      const newErrors = []
      const {fetch} = apiClient()

      // 新規タグを作成する
      const submitTag= async(data) =>{
            setErrors([])
            const response = await fetch(API_ENDPOINTS.CREATE_TAG, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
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
                  
                  const newTag = data.data
                  const folderName = newTag["tag_folder_name"]; 

                  setTags(prev => {
                        const updated = { ...prev };

                        if (Array.isArray(updated[folderName])) {
                              // 既にフォルダがある場合は重複チェックして追加
                                    const exists = updated[folderName].some(t => t.id === newTag.id);
                              if (!exists) {
                                    updated[folderName] = [...updated[folderName], newTag];
                              }
                        } else {
                              // フォルダがなければ新規作成
                              updated[folderName] = [newTag];
                        }

                        return updated;
                  });
                  

                  setCreateSuccessMsg(data.message)
                  setSendingTagData([])
                  setTotalTagsCount(totalTagsCount + 1)
                  setTimeout(() => {
                        setCreateSuccessMsg("")
                  }, 3000);
                  setErrors([])  
            }
      })


      return {
            mutate,
            isPending,
      }
}