import { useParams } from "react-router-dom"
import { useCommonContext } from "../../../context/CommonContext"
import { apiClient } from "../../../services/ApiClient"
import { useMutation } from "@tanstack/react-query"
import { useInflowActionContext } from "../context/InflowActionContext"
import { useInflowActionSearchContext } from "../context/InflowActionSearchContext"
import { API_ENDPOINTS } from "../../../config/config"


export function useDeleteInflowAction(){
      const {setSuccessMessage, setOpenModal, errorProcess, directToLogin, token} = useCommonContext()
      const {setInflowActionsData,setOriginalInflowActionsData, setIsInflowActionDeleteSuccess} = useInflowActionContext()
      const {id} = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient(token)
      const {setIsSearching} = useInflowActionSearchContext()

      const destroyInflowAction = async(id) =>{
            const response = await fetch(`${API_ENDPOINTS.DELETE_INFLOW_ACTION}/${id}`, data)
            return response.data
      }

      const {isPending:isDeleting, mutate:mutateDestory, isSuccess} = useMutation({
            mutationFn: destroyInflowAction,

            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  console.log(data);
                  const inflowActions = data.data
                  setIsSearching(false)
                  setOpenModal(false)
                  setSuccessMessage(data.message)
                  setIsInflowActionDeleteSuccess(true)
                  setInflowActionsData(inflowActions)
                  setOriginalInflowActionsData(inflowActions)

                  setTimeout(() => {
                        setIsInflowActionDeleteSuccess(false)
                        setSuccessMessage("")
                  }, 3000);

                  setErrors([])
            }
      })

      return {
            mutateDestory,
            isDeleting,
            isSuccess
      }
}