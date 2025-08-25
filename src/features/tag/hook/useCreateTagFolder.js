import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";
import { useParams } from "react-router-dom";

export function useCreateTagFolder(){
      const [isFetchingData, setIsFetchingData] = useState(true)
      const {setErrors, setSuccessMessage, errorProcess,directToLogin, token} = useCommonContext()
      const { setTagFolder} = useTagCommonContext()
      const {fetch} = apiClient(token)
      const {id} = useParams()


      // 新規タグフォルダを作成する
      const submitTagFolder = async(data) =>{
            const response = await fetch(API_ENDPOINTS.CREATE_TAG_FOLDER, data)
            return response.data
      }

      // タグフォルダ一覧を取得する
      const fetchTagFoldersByAccount = async(data) =>{
            const response = await fetch(API_ENDPOINTS.GET_TAG_FOLDERS, data)
            return response.data
      }

      
      const {isPending: isCreating, mutate: createTagFolder} = useMutation({
            mutationFn: submitTagFolder,

            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  const newTagFolders = data.data //新しく取得したタグフォルダデータ
                  
                  setSuccessMessage(data.message)
                  setTagFolder(newTagFolders)
                  setErrors([])
                  setTimeout(()=>{
                        setSuccessMessage("")
                  }, 3000)
            }
      })


      const {isPending: isFetching, mutate: fetchTagFolder} = useMutation({
            mutationFn: fetchTagFoldersByAccount,
            onError: (error)=>{
                  directToLogin(error, id)
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  const folders = data.data
                  setTagFolder(folders)
                  setIsFetchingData(false)
                  setErrors([])
            }
      })



      return {
            isFetchingData,
            createTagFolder,
            isCreating,
            isFetching,
            fetchTagFolder,
      }
}