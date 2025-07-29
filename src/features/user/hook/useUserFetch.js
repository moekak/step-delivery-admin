import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useUserContext } from "../context/UserContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";

export function useUserFetch(){
      const id = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient()
      const {setUsers, setOriginalUsers} = useUserContext()


      // タグデータを取得する
      const fetchSpecificTag = async() =>{
            const response = await fetch(API_ENDPOINTS.GET_USERS, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchSpecificTag,

            onError: (error)=>{
                  console.log(error);
            },
            onSuccess: (data)=>{
                  setOriginalUsers(data.data)
                  setUsers(data.data)    
            }
      })

      return {
            isPending,
            mutate,
      }

}