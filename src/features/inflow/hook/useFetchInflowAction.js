import { useMutation } from "@tanstack/react-query";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useParams } from "react-router-dom";
import { useInflowActionContext } from "../context/InflowActionContext";
import { useInflowActionSearchContext } from "../context/InflowActionSearchContext";

export function useFetchInflowAction(type=null){
      const {setErrors, errorProcess,directToLogin, token} = useCommonContext()
      const {setInflowActionsData,setInflowActionDetail, selectedInflowAction, setOriginalInflowActionsData} = useInflowActionContext()
      const {fetch} = apiClient(token)
      const {id} = useParams()
      const {setIsSearching} = useInflowActionSearchContext()

      const url = type === "byDate" ? API_ENDPOINTS.GET_INFLOW_ACTIONS_BY_DATE : API_ENDPOINTS.GET_INFLOW_ACTIONS_BY_FOLDER
      const data = type === "byDate" ? {account_id: id, inflow_action_id:selectedInflowAction.id}: {account_id: id}

      // 流入アクションデータを取得する
      const fetchInflowActionsByAccount = async() =>{
            const response = await fetch(url, data)
            return response.data
      }


      const {isPending: isFetching, mutate: fetchInflowAction} = useMutation({
            mutationFn: fetchInflowActionsByAccount,
            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
                  setIsSearching(false)
            },
            onSuccess: (data)=>{
                  console.log(data);
                  const inflowActions = data.data
                  setIsSearching(false)

                  if(type === "byDate"){
                        setInflowActionDetail(inflowActions) 
                  }else{
                        setInflowActionsData(inflowActions)
                        setOriginalInflowActionsData(inflowActions)
                        setInflowFolders(inflowActions)
                  }
            
                  setErrors([])
            }
      })


      return {
            fetchInflowAction,
            isFetching
      }
}