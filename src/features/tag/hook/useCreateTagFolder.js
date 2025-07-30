import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";

export function useCreateTagFolder(){
      const [isFetchingData, setIsFetchingData] = useState(true)
      const {setErrors, setSuccessMessage, errorProcess} = useCommonContext()
      const { setTagFolder } = useTagCommonContext()
      const {fetch} = apiClient()
  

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
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  console.log(data);
                  const newTagFolders = data.data
                  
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
                  console.log(error);  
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