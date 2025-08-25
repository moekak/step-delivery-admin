import { useParams } from "react-router-dom"
import { useCommonContext } from "../../../context/CommonContext"
import { apiClient } from "../../../services/ApiClient"
import { useMutation } from "@tanstack/react-query"
import { useInflowActionContext } from "../context/InflowActionContext"
import { useInflowActionSearchContext } from "../context/InflowActionSearchContext"
import { API_ENDPOINTS } from "../../../config/config"


export function useDeleteInflowActionFolder(){
      const {setSuccessMessage, setOpenModal, errorProcess, directToLogin, token} = useCommonContext()
      const {setInflowActionsData,setOriginalInflowActionsData, setIsInflowActionFolderDeleteSuccess} = useInflowActionContext()
      const {id} = useParams()
      const data = {"account_id": id}
      const {fetch} = apiClient(token)
      const {setIsSearching} = useInflowActionSearchContext()

      const destroyInflowActionFolder = async(id) =>{
            const response = await fetch(`${API_ENDPOINTS.DELETE_INFLOW_ACTION_FOLDER}/${id}`, data)
            return response.data
      }

      const {isPending:isDeleting, mutate:mutateDestory, isSuccess} = useMutation({
            mutationFn: destroyInflowActionFolder,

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
                  setIsInflowActionFolderDeleteSuccess(true)
                  setInflowActionsData(inflowActions)
                  setOriginalInflowActionsData(inflowActions)

                  setTimeout(() => {
                        setIsInflowActionFolderDeleteSuccess(false)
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