
import { useMutation } from "@tanstack/react-query"
import { API_ENDPOINTS } from "../../../config/config"
import { apiClient } from "../../../services/ApiClient"
import { useCommonContext } from "../../../context/CommonContext"
import { useParams } from "react-router-dom"
import { useAccountContext } from "../context/useAccount"

export function useUserCodeSetting(){
      const {errorProcess, setSuccessMessage, setOpenModal, setErrors, directToLogin, token} = useCommonContext()
      const {fetch} = apiClient(token)
      const {isNewPrefix} = useAccountContext()
      const {id} = useParams()

      // 顧客コードの先頭に文字を作成
      const submitCode = async(data) =>{
            setErrors([])

            const URL = isNewPrefix ? API_ENDPOINTS.CREATE_CUSTOMER_CODE : `${API_ENDPOINTS.UPDATE_CUSTOMER_CODE}/${data["prefixId"]}`
            const response = await fetch(URL, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: submitCode,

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
            isPending,
            mutate,
      }
}