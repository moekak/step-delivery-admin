import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";

export function useCreateTag(){
      const token = localStorage.getItem('token');
      const {setErrors, setSuccessMsg} = useTagCommonContext()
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
                  const errorMessages= error["response"]["data"]["errors"]

                  for(const errorMessage in errorMessages){
                        newErrors.push(errorMessages[errorMessage][0])
                  }
                  
                  setErrors(newErrors)

            },
            onSuccess: (data)=>{

                  console.log(data);
                  console.log(tags);
                  
                  const tag = data.data
                  setTags(prev => [
                        ...prev,
                        {
                              id: tag.id,
                              tag_folder_id: tag.tag_folder_id,
                              tag_name: tag.tag_name,
                              tag_color: tag.tag_color,
                              description: tag.description,
                              created_at: tag.created_at,
                              updated_at: tag.updated_at,
                              // tag_folder: tag.tag_folder, // 必要であれば
                              // tag_user: tag.tag_user      // 必要であれば
                        }
                        ]);
                  
                  console.log(tags);
                  
                  setSuccessMsg(data.message)
                  setSendingTagData([])
                  setTimeout(() => {
                        setSuccessMsg("")
                  }, 3000);
                  setErrors([])  
            }
      })


      return {
            mutate,
            isPending,
      }
}