import { useMutation } from "@tanstack/react-query";
import { useState } from "react";


import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useParams } from "react-router-dom";
import { useInflowActionCreateContext } from "../context/InflowActionCreateContext";
import { useInflowActionSearchContext } from "../context/InflowActionSearchContext";

export function useCreateInflowFolder(){
      const {setErrors, setSuccessMessage, errorProcess,directToLogin, token} = useCommonContext()
      const {setInflowFolders} = useInflowActionCreateContext()
      const {fetch} = apiClient(token)
      const {id} = useParams()
      const {setIsSearching} = useInflowActionSearchContext()

      // 新規タグフォルダを作成する
      const submitInflowFolder = async(data) =>{
            setErrors([])
            const response = await fetch(API_ENDPOINTS.CREATE_INFLOW_FOLDER, data)
            return response.data
      }

      // タグフォルダ一覧を取得する
      const fetchInflowFoldersByAccount = async(data) =>{
            const response = await fetch(API_ENDPOINTS.GET_INFLOW_FOLDERS, data)
            return response.data
      }

      
      const {isPending: isCreating, mutate: createInflowFolder} = useMutation({
            mutationFn: submitInflowFolder,

            onError: (error)=>{
                  console.log(error);
                  setIsSearching(false)
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{

                  console.log(data.data);
                  // const newTagFolders = data.data //新しく取得したタグフォルダデータ
                  setInflowFolders(data.data)
                  setSuccessMessage(data.message)
                  setIsSearching(false)
                  setTimeout(()=>{
                        setSuccessMessage("")
                  }, 3000)
            }
      })


      const {isPending: isFetching, mutate: fetchInflowFolder} = useMutation({
            mutationFn: fetchInflowFoldersByAccount,
            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  console.log(data);
                  const folders = data.data
                  setInflowFolders(folders)
                  
                  setErrors([])
            }
      })



      return {
            createInflowFolder,
            isCreating,
            isFetching,
            fetchInflowFolder,
      }
}