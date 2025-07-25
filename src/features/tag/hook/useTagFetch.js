import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTagCommonContext } from "../context/TagCommonContext";

export function useTagFetch(){
      const id = useParams()
      const data = {"account_id": id}
      const token  = localStorage.getItem("token")
      const {setTags, setTotalTagsCount} = useTagCommonContext()

      // タグデータ覧を取得する
      const fetchTagsByAccount = async() =>{
            const response = await axios.post(
                  "https://step-api.tokyo/api/get/tags",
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
            mutationFn: fetchTagsByAccount,

            onError: (error)=>{
                  console.log(error);
            },
            onSuccess: (data)=>{
                  const tags = data.data
                  console.log(tags);
                  
                  setTags(tags)   

            }
      })

      return {
            isPending,
            mutate
      }

}