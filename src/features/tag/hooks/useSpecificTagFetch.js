import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTagCommonContext } from "../context/TagCommonContext";

export function useSpecificTagFetch(type){
      const id = useParams()
      const data = {"account_id": id}
      const token  = localStorage.getItem("token")
      const {selectedTagId, setSendingTagData, setDeleteTag} = useTagCommonContext()


      // タグデータを取得する
      const fetchSpecificTag = async() =>{
            const response = await axios.post(
                  `https://step-api.tokyo/api/show/tag/${selectedTagId}`,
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
            mutationFn: fetchSpecificTag,

            onError: (error)=>{
                  console.log(error);
            },
            onSuccess: (data)=>{
                  console.log(data);
                  const tag = data.data

                  
                  if(type === "edit"){
                        setSendingTagData(tag)
                  }else if(type === "delete"){
                        console.log(data.data);
                        
                        setDeleteTag(tag)
                  }
                  
            }
      })

      return {
            isPending,
            mutate,
      }

}