import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

import { useTagCommonContext } from "../context/TagCommonContext";

export function useCreateTagFolder(){
      const [errorMsg, setErrorMsg] = useState("")
      const [successMsg, setSuccessrMsg] = useState("")
      const token = localStorage.getItem('token');
      const [isFetchingData, setIsFetchingData] = useState(true)
      const { tagFolder,setTagFolder } = useTagCommonContext()
      // 新規タグフォルダを作成する
      const submitTagFolder = async(data) =>{
            const response = await axios.post(
                  "https://step-api.tokyo/api/create/tag/folder",
                  data,
                  {
                        headers: {
                        Authorization: token ? `Bearer ${token}` : '',
                        'Content-Type': 'application/json',
                        },
                  }
            );

            return response.data
      }

      // タグフォルダ一覧を取得する
      const fetchTagFoldersByAccount = async(data) =>{
            const response = await axios.post(
                  "https://step-api.tokyo/api/tag/folder",
                  data,
                  {
                        headers: {
                        Authorization: token ? `Bearer ${token}` : '',
                        'Content-Type': 'application/json',
                        },
                  }
            );

            return response.data
      }

      
      const {isPending: isCreating, mutate: createTagFolder} = useMutation({
            mutationFn: submitTagFolder,

            onError: (error)=>{
                  const errorMsg = error.response.data.message
                  setErrorMsg(errorMsg)
            },
            onSuccess: (data)=>{
                  setSuccessrMsg(data.message)
                  const newTagFolder = data.data
                  setTagFolder(prev => [
                        ...prev,
                        {
                              id: newTagFolder.id,
                              tag_folder: newTagFolder.tag_folder,
                        }
                        ]);
                  setErrorMsg("")
                  setTimeout(()=>{
                        setSuccessrMsg("")
                  }, 3000)
            }
      })


      const {isPending: isFetching, mutate: fetchTagFolder} = useMutation({
            mutationFn: fetchTagFoldersByAccount,

            onError: (error)=>{
                  const errorMsg = error.response.data.message
                  setErrorMsg(errorMsg)
                  
            },
            onSuccess: (data)=>{

                  const folders = data.data
                  setTagFolder(folders)

                  setIsFetchingData(false)
                  setSuccessrMsg(data.message)
                  setErrorMsg("")
                  setTimeout(()=>{
                        setSuccessrMsg("")
                  }, 3000)
            }
      })



      return {
            isFetchingData,
            createTagFolder,
            isCreating,
            isFetching,
            errorMsg,
            fetchTagFolder,
            successMsg,
      }
}