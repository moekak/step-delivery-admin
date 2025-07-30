import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";
import { useCommonContext } from "../../../context/CommonContext";

export function useCreateTag(){
      const {setErrors, setSuccessMessage, errorProcess} = useCommonContext()
      const {setTotalTagsCount,totalTagsCount, setOriginalTags, setIsTagCreateSuccess} = useTagCommonContext()
      const {setSendingTagData, setTags} = useTagCommonContext()
      const {fetch} = apiClient()

      // 新規タグを作成する
      const submitTag= async(data) =>{
            setErrors([])
            const response = await fetch(API_ENDPOINTS.CREATE_TAG, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: submitTag,

            onError: (error)=>{
                  errorProcess(error)
            },
            onSuccess: (data)=>{
                  const newTags = data.data
                  setTags(newTags)
                  setOriginalTags(newTags)
                  setIsTagCreateSuccess(true)
                  
                  setSuccessMessage(data.message)
                  setSendingTagData([])
                  setTotalTagsCount(totalTagsCount + 1)
                  setTimeout(() => {
                        setSuccessMessage("")
                        setIsTagCreateSuccess(false)
                  }, 3000);
                  setErrors([])  
            }
      })


      return {
            mutate,
            isPending,
      }
}