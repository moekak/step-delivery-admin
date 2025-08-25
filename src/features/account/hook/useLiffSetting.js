
import { useMutation } from "@tanstack/react-query"
import { API_ENDPOINTS } from "../../../config/config"
import { apiClient } from "../../../services/ApiClient"
import { useCommonContext } from "../../../context/CommonContext"
import { useParams } from "react-router-dom"
import { useAccountContext } from "../context/useAccount"

export function useLiffSetting(){
      const {errorProcess, setSuccessMessage, setOpenModal, setErrors, directToLogin, token} = useCommonContext()
      const {fetch} = apiClient(token)
      const {isNewLiff} = useAccountContext()
      const {id} = useParams()

      // LIFFID登録処理
      const submitLiff = async(data) =>{
            setErrors([])

            const URL = isNewLiff ? API_ENDPOINTS.CREATE_LIFF : `${API_ENDPOINTS.UPDATE_LIFF}`
            const response = await fetch(URL, data)
            return response.data
      }

      const {isPending: isCreatingLiff, mutate: mutateLiff} = useMutation({
            mutationFn: submitLiff,

            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  console.log(data);
                  
                  setOpenModal(false)
                  setSuccessMessage(data.message)
                  setTimeout(() => {
                        setSuccessMessage("")
                  }, 3000);
            }
      })

      return {
            isCreatingLiff,
            mutateLiff,
      }
}