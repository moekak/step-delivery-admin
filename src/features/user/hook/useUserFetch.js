import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useUserContext } from "../context/UserContext";

export function useUserFetch(type){
      const id = useParams()
      const data = {"account_id": id}
      const token  = localStorage.getItem("token")
      const {setUsers} = useUserContext()


      // タグデータを取得する
      const fetchSpecificTag = async() =>{
            const response = await axios.post(
                  `https://step-api.tokyo/api/get/users`,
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
                  setUsers(data.data)
                  console.log(data);


                  
            }
      })

      return {
            isPending,
            mutate,
      }

}