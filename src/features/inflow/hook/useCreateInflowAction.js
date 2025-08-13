import { useMutation } from "@tanstack/react-query";
import { useState } from "react";


import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useParams } from "react-router-dom";
import { useInflowActionCreateContext } from "../context/InflowActionCreateContext";
import { useInflowActionContext } from "../context/InflowActionContext";

export function useCreateInflowAction(){
      const {setErrors, setSuccessMessage, errorProcess,directToLogin, token} = useCommonContext()
      const {setInflowActions} = useInflowActionCreateContext()
      const {fetch} = apiClient(token)
      const {id} = useParams()
      const {setInflowActionsData} = useInflowActionContext()

      // 流入アクションを作成する
      const submitInflowAction= async(data) =>{
            setErrors([])
            const response = await fetch(API_ENDPOINTS.CREATE_INFLOW_ACTIONS, data)
            return response.data
      }




      const {isPending: isCreating, mutate: createInflowAction} = useMutation({
            mutationFn: submitInflowAction,

            onError: (error)=>{
                  console.log(error);
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  setInflowActionsData(data.data)
                  
                  console.log(data);
                  // const newTagFolders = data.data //新しく取得したタグフォルダデータ
                  // setInflowFolders(data.data)
                  setSuccessMessage(data.message)
                  setInflowActions({})
                  // setTagFolder(newTagFolders)
                  // setErrors([])
                  setTimeout(()=>{
                        setSuccessMessage("")
                  }, 3000)
            }
      })





      return {
            createInflowAction,
            isCreating,
      }
}