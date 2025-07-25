import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";

export function useCreateTag(){
      const token = localStorage.getItem('token');
      const {setCreateSuccessMsg, setErrors, setTotalTagsCount,totalTagsCount} = useTagCommonContext()
      const {setSendingTagData, setTags, tags} = useTagCommonContext()
      const newErrors = []

      // 新規タグを作成する
      const submitTag= async(data) =>{
            setErrors([])
            const response = await axios.post(
                  "https://step-api.tokyo/api/create/tag",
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

                  console.log(data);
                  console.log(tags);
                  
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
                  
                  console.log(tags);
                  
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