import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCreateInflowFolder} from '../../../hook/useCreateInflowFolder'
import { Skeleton } from '@mui/material'

function InflowFolderCreate() {
      const [isCreatingFolder, setIsCreatingFolder] = useState(false)
      const {id} = useParams()
      const [inflowTag, setInflowTag] = useState({account_id: id})
      const {createInflowFolder,isCreating,fetchInflowFolder, isFetching} = useCreateInflowFolder()
      // const { createTagFolder, isCreating} = useCreateTagFolder()
      // const [newTagFolder, setNewTagFolder] = useState("")
      // const {id} = useParams()

      const handleSubmit = (e) =>{
            e.preventDefault()
            createInflowFolder(inflowTag)
      }

      useEffect(()=>{
            fetchInflowFolder({"account_id": id})
      },[])


      return (
            <>
                  {isFetching ? (
                        // Skeleton表示
                        <div className="w-full">
                              <Skeleton 
                                    variant="rounded" 
                                    width="100%" 
                                    height={40}
                                    animation="wave"
                                    sx={{ borderRadius: '6px' }}
                              />
                        </div>
                  ) : !isCreatingFolder ? (
                        <button
                              type="button"
                              className="w-full px-3 py-2 text-sm text-gray-600 border border-dashed border-gray-300 rounded-md hover:border-gray-400 hover:text-gray-700 transition-colors"
                              onClick={() => setIsCreatingFolder(true)}
                              disabled={isFetching || isCreating}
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
                                    onChange={(e)=>{
                                          setInflowTag((prev) => ({
                                                ...prev,
                                                inflow_folder: e.target.value
                                          }));
                                    }}
                                    disabled={isFetching || isCreating}
                                    maxLength={50}
                                    minLength={1}
                              />
                              <button
                                    type="button"
                                    className="flex items-center px-3 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300"
                                    onClick={handleSubmit}
                                    disabled={isCreating || isFetching}
                              >
                                    {isCreating && (
                                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                    )}
                                    {isCreating ? '作成中...' : '作成'}
                              </button>
                              <button
                                    type="button"
                                    className="px-3 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                                    onClick={()=>{
                                          // setNewTagFolder("")
                                          setIsCreatingFolder(false)
                                    }}
                              >
                                    キャンセル
                              </button>
                        </div>
                  )}
            </>
      );
}

export default InflowFolderCreate