import { useMutation } from "@tanstack/react-query";
import { useState } from "react";


import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useParams } from "react-router-dom";
import { useInflowActionCreateContext } from "../context/InflowActionCreateContext";
import { useInflowActionContext } from "../context/InflowActionContext";

export function useFetchInflowAction(){
      const {setErrors, setSuccessMessage, errorProcess,directToLogin} = useCommonContext()
      const {setInflowActionsData} = useInflowActionContext()
      const {fetch} = apiClient()
      const {id} = useParams()
      const data = {account_id: id}



      // 流入アクションデータを取得する
      const fetchInflowActionsByAccount = async() =>{
            const response = await fetch(API_ENDPOINTS.GET_INFLOW_ACTIONS, data)
            return response.data
      }


      const {isPending: isFetching, mutate: fetchInflowAction} = useMutation({
            mutationFn: fetchInflowActionsByAccount,
            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  console.log(data);
                  const inflowActions = data.data
                  setInflowActionsData(inflowActions)
                  setInflowFolders(inflowActions)
            
                  setErrors([])
            }
      })


      return {
            fetchInflowAction,
            isFetching
      }
}