import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

function TagFolderCreate() {
      const [isCreatingFolder, setIsCreatingFolder] = useState(false)
      const [tagFolder, setTagFolder] = useState("")

      const createTagFolder = async(data) =>{
            const response = await axios.post("https://step-api.tokyo/api/create/tag/folder", data)
            return response.data
      }

      const handleSubmit = (e) =>{
            e.preventDefault()
            mutate({"tag_folder" : tagFolder})
      }

      const {isPending, mutate} = useMutation({
            mutationFn: createTagFolder,
                  
            onError: (error)=>{
                  console.error('フォルダ作成エラー:', error)
            },
            onSuccess: (data)=>{
                  console.log(data);
            }
      })

      return (
            <>
                  {!isCreatingFolder ? (
                        <button
                              type="button"
                              className="w-full px-3 py-2 text-sm text-gray-600 border border-dashed border-gray-300 rounded-md hover:border-gray-400 hover:text-gray-700 transition-colors"
                              onClick={() => setIsCreatingFolder(true)}
                        >
                              + 新しいフォルダを作成
                        </button>
                  ) : (
                        <div className="flex gap-2">
                              <input
                                    type="text"
                                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                    placeholder="フォルダ名を入力..."
                                    autoFocus
                                    onChange={(e)=> setTagFolder(e.target.value)}
                              />
                              <button
                                    type="button"
                                    className="px-3 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300"
                                    onClick={handleSubmit}
                                    // onClick={handleCreateFolder}
                                    // disabled={!newFolderName.trim() || isFolderPending}
                              >
                                    作成
                                    {/* {isFolderPending ? '作成中...' : '作成'} */}
                              </button>
                              <button
                                    type="button"
                                    className="px-3 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
      
                              >
                                    キャンセル
                              </button>
                        </div>
                  )}
            </>
      )     
}

export default TagFolderCreate