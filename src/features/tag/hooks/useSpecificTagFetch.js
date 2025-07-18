import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useTagEditContext } from "../context/TagEditContext";
import { useState } from "react";
import { useTagCommonContext } from "../context/TagCommonContext";

export function useSpecificTagFetch(){
      const id = useParams()
      const {selectedTagId} = useTagEditContext()
      const data = {"account_id": id}
      const token  = localStorage.getItem("token")
      const [tag, setTag] = useState([])
      const {setSendingTagData} = useTagCommonContext()


      // タグデータ覧を取得する
      const fetchSpecificTag = async() =>{
            const response = await axios.post(
                  `https://step-api.tokyo/api/edit/tag/${selectedTagId}`,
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
                  setSendingTagData(data.data)
            }
      })

      return {
            isPending,
            mutate,
            tag
      }

}