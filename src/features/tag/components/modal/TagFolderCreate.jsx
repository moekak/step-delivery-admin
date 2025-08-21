
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCreateTagFolder } from '../../hook/useCreateTagFolder'
import { useCommonContext } from '../../../../context/CommonContext'

function TagFolderCreate({isPending}) {
      const [isCreatingFolder, setIsCreatingFolder] = useState(false)
      const { createTagFolder, isCreating} = useCreateTagFolder()
      const [newTagFolder, setNewTagFolder] = useState("")
      const {setErrors} = useCommonContext()
      const {id} = useParams()

      const handleSubmit = (e) =>{
            e.preventDefault()
            createTagFolder({"tag_folder" : newTagFolder, "account_id":id})
            setNewTagFolder("")
      }


      return (
            <>
                  {!isCreatingFolder ? (
                        <button
                              type="button"
                              className="w-full px-3 py-2 text-sm text-gray-600 border border-dashed border-gray-300 rounded-md hover:border-gray-400 hover:text-gray-700 transition-colors"
                              onClick={() => setIsCreatingFolder(true)}
                              disabled={isPending}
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
                                    onChange={(e)=> setNewTagFolder(e.target.value)}
                                    value={newTagFolder}
                                    disabled={isPending}
                                    maxLength={50}
                                    minLength={1}
                              />
                              <button
                                    type="button"
                                    className="flex items-center px-3 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300"
                                    onClick={handleSubmit}
                                    disabled={isCreating || isPending}
                              >
                                    {isCreating &&(
                                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                    )}
                                    {isCreating ? '作成中...' : '作成'}
                              </button>
                              <button
                                    type="button"
                                    className="px-3 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                                    onClick={()=>{
                                          setNewTagFolder("")
                                          setIsCreatingFolder(false)
                                          setErrors([])
                                    }}
                              >
                                    キャンセル
                              </button>
                        </div>
                  )}
            </>
      )     
}

export default TagFolderCreate