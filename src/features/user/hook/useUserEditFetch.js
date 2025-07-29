import { useParams } from "react-router-dom"
import { useUserContext } from "../context/UserContext"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import axios from "axios"
import { API_ENDPOINTS } from "../../../config/config"
import { apiClient } from "../../../services/ApiClient"

export function useUserEditFetch(){
      const {fetch} = apiClient()
      const {setUsers, selectedUser, setIsSuccess, setSuccessMessage, setOpenMenu, setSelectedUser} = useUserContext()
      const [errors, setErrors] = useState([])
      const newErrors = []


      // タグデータを取得する
      const fetchSpecificTag = async(data) =>{
            const response = await fetch(`${API_ENDPOINTS.UPDATE_USER}/${selectedUser.id}`, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchSpecificTag,

            onError: (error)=>{
                  console.log(error);
                  const errorMessages= error["response"]["data"]["error"]["details"]
                  for(const errorMessage in errorMessages){
                        newErrors.push(errorMessages[errorMessage][0])
                  }
                  setErrors(newErrors)
            },
            onSuccess: (data)=>{
                  setIsSuccess(true)
                  setSuccessMessage(data.message)
                  setOpenMenu(false)
                  setSelectedUser(null)
                  setTimeout(() => {
                        setIsSuccess(false)
                        setSuccessMessage("")
                  }, 3000);
                  setUsers(data.data)
            }
      })

      return {
            isPending,
            mutate,
            errors
      }
}