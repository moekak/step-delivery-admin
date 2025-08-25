import { useParams } from "react-router-dom"
import { useUserContext } from "../context/UserContext"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import axios from "axios"
import { API_ENDPOINTS } from "../../../config/config"
import { apiClient } from "../../../services/ApiClient"
import { useCommonContext } from "../../../context/CommonContext"
import { useUserSearchContext } from "../context/UserSearchContext"

export function useUserEditFetch(){
      const {setUsers, selectedUser,  setSelectedUser, setOriginalUsers} = useUserContext()
      const {errorProcess, setSuccessMessage, setOpenModal, directToLogin, token} = useCommonContext()
      const {clearAllFilters} = useUserSearchContext()
      const {id} = useParams()
      const {fetch} = apiClient(token)

      // ユーザーデータを更新する
      const submitUser = async(data) =>{
            const response = await fetch(`${API_ENDPOINTS.UPDATE_USER}/${selectedUser.id}`, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: submitUser,

            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            
            onSuccess: (data)=>{
                  clearAllFilters()
                  setUsers(data.data)
                  setOriginalUsers(data.data)
                  setSuccessMessage(data.message)
                  setOpenModal(false)
                  setSelectedUser(null)
                  setTimeout(() => {
                        setSuccessMessage("")
                  }, 3000);
            }
      })

      return {
            isPending,
            mutate,
      }
}