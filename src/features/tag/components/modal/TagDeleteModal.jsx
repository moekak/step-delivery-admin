
import { useEffect, useState } from "react"
import { useTagCommonContext } from "../../context/TagCommonContext"
import { Skeleton } from "@mui/material"
import { useSpecificTagFetch } from "../../hooks/useSpecificTagFetch"
import { useDeleteTag } from "../../hooks/useDeleteTag"

function TagDeleteModal({setShowTagDeleteModal}) {
      const {mutate, isPending} = useSpecificTagFetch("delete")
      const { errors, deleteTag, successMsg,tags } = useTagCommonContext()
      const {mutateDestory, isDeleting, isSuccess} = useDeleteTag()
      const [confirmText, setConfirmText] = useState('')
      const [isConfirmed, setIsConfirmed] = useState(true)

      const handleSubmit= (e) =>{
            e.preventDefault()
            setIsConfirmed(true)
            if(confirmText === deleteTag.tag_name){
                  setIsConfirmed(true)
                  mutateDestory() 
            }else{
                  setIsConfirmed(false)
            }
            
      }

      useEffect(()=>{
            if(isSuccess){
                  setShowTagDeleteModal(false)  
                  
            }  
      }, [isSuccess])


      // 削除タグの取得
      useEffect(() => {
            mutate()
      }, [])

      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">タグの削除</h3>

                        {!isConfirmed && (
                              <div className="mt-2 mb-3 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 shadow-sm">
                                    <p className="text-left">正しい削除するタグ名を入力してください</p>
                              </div>
                        )}
                        
                        {/* 警告メッセージ */}
                        <div className="mb-4 rounded-md border border-red-300 bg-red-50 p-4">
                              <div className="flex">
                                    <div className="flex-shrink-0">
                                          <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                          </svg>
                                    </div>
                                    <div className="ml-3">
                                          <h3 className="text-sm font-medium text-red-800 text-left">警告</h3>
                                          <div className="mt-2 text-sm text-red-700">
                                                <p className="mb-2 text-left">この操作は取り消すことができません。<br />
                                                タグを削除すると、それに紐づいているユーザーのタグ情報もすべて削除されます。</p>
                                          </div>
                                    </div>
                              </div>
                        </div>

                        {errors.length > 0 && (
                              <div className="mt-2 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 shadow-sm">
                                    <ul className="list-disc pl-5 space-y-1">
                                          {errors.map((error, index) => (
                                                <li key={index} className="text-left">
                                                      {error}
                                                </li>
                                          ))}
                                    </ul>
                              </div>
                        )}

                        {successMsg !== "" && (
                              <div className="mt-2 rounded-md border border-green-300 bg-green-50 p-4 text-sm text-green-800 shadow-sm">
                                    <ul className="list-disc pl-5 space-y-1">
                                          <li className="text-left">{successMsg}</li>
                                    </ul>
                              </div>
                        )}

                        <div className="space-y-4 mt-4">
                              {/* 削除対象タグの表示 */}
                              <div>
                                    {isPending ? (
                                          <>
                                                <Skeleton variant="text" width={120} height={20} className="mb-2" />
                                                <Skeleton variant="rectangular" width="100%" height={52} />
                                          </>
                                    ) : (
                                          <>
                                                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">削除対象のタグ</label>
                                                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-md border">
                                                      <div 
                                                            className="w-4 h-4 rounded border border-gray-300"
                                                            style={{ backgroundColor: deleteTag.tag_color }}
                                                      />
                                                      <span className="text-sm font-medium text-gray-900">{deleteTag.tag_name}</span>
                                                      {deleteTag.description && (
                                                            <span className="text-xs text-gray-500">- {deleteTag.description}</span>
                                                      )}
                                                </div>
                                          </>
                                    )}
                              </div>

                              {/* 確認テキスト入力 */}
                              <div>
                                    {isPending ? (
                                          <>
                                                <Skeleton variant="text" width={250} height={20} className="mb-1" />
                                                <Skeleton variant="rectangular" width="100%" height={40} />
                                                <Skeleton variant="text" width={150} height={16} className="mt-1" />
                                          </>
                                    ) : (
                                          <>
                                                <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                                                      確認のため、削除するタグ名を入力してください <span className="text-red-500">*</span>
                                                </label>
                                                <input 
                                                      type="text"
                                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                                                      placeholder={deleteTag.tag_name}
                                                      onChange={(e) => setConfirmText(e.target.value)}
                                                      value={confirmText}
                                                      disabled={isDeleting}
                                                />
                                                <p className="mt-1 text-xs text-gray-500 text-left">
                                                      「{deleteTag.tag_name}」と入力してください
                                                </p>
                                          </>
                                    )}
                              </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                              {isPending ? (
                                    <>
                                          <Skeleton variant="rectangular" width="50%" height={40} />
                                          <Skeleton variant="rectangular" width="50%" height={40} />
                                    </>
                              ) : (
                                    <>
                                          <button 
                                                onClick={(e)=> handleSubmit(e)}
                                                disabled={isDeleting}
                                                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                                          >
                                                <div className="flex items-center justify-center">
                                                      {isDeleting && (
                                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                      )}
                                                      {isDeleting ? '削除中...' : '削除'}
                                                </div>
                                          </button>
                                          <button 
                                                className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors" 
                                                onClick={() => setShowTagDeleteModal(false)}
                                                disabled={isDeleting}
                                          >
                                                キャンセル
                                          </button>
                                    </>
                              )}
                        </div>
                  </div>
            </div>
      )
}

export default TagDeleteModal