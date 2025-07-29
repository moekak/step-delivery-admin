import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { useTagCommonContext } from "../context/TagCommonContext";
import { API_ENDPOINTS } from "../../../config/config";
import { apiClient } from "../../../services/ApiClient";

export function useTagFetchByScroll(){
      const {fetch} = apiClient()
      const {setTags, setOriginalTags, setIsAllData} = useTagCommonContext()
      let count = 0
      // タグデータ覧を取得する
      const fetchTagsByScroll = async(data) =>{
            const response = await fetch(`${API_ENDPOINTS.GET_TAGS_BY_SCROLL}/${data["count"]}`, data)
            return response.data
      }

      const {isPending, mutate} = useMutation({
            mutationFn: fetchTagsByScroll,

            onError: (error)=>{
                  console.log(error);
            },
            onSuccess: (data)=>{
                  console.log(data);
                  
                  const tags = data.data
                  count = tags?.length || 0
                  if(tags.length > 0){
                        setTags(prev => {
                              const folderName = tags[0]["tag_folder_name"];
                              const newTagList = [...(prev[folderName] || []), ...tags]; // ← 破壊せずに新しく作る

                              return {
                                    ...prev,
                                    [folderName]: newTagList
                              };
                        });
                  }
                  // const tags = data.data
                  // setOriginalTags(tags)
                  // setTags(tags)   
            }
      })

      return {
            isPending,
            mutate,
            count
      }

}