import { useEffect, useState } from "react"
import { useTagCommonContext } from "../../context/TagCommonContext"
import { useDeleteTagFolder } from "../../hook/useDeleteTagFolder"
import { useCommonContext } from "../../../../context/CommonContext"


function TagFolderDelete() {
      const {errors, resetState,setErrors} = useCommonContext()
      const { tagFolders, selectedFolderName} = useTagCommonContext()
      const [confirmText, setConfirmText] = useState('')
      const [isConfirmed, setIsConfirmed] = useState(true)
      const {isDeleting, mutateDestory} = useDeleteTagFolder()

      // 選択されたフォルダの情報を取得
      const selectedFolder = tagFolders?.find(folder => folder.name === selectedFolderName)
      console.log(selectedFolder);
      

      const handleSubmit = (e) => {
            e.preventDefault()
            setIsConfirmed(true)
            if(confirmText === selectedFolderName){
                  setIsConfirmed(true)
                  mutateDestory() 
            }else{
                  setIsConfirmed(false)
            }
      }


      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">フォルダの削除</h3>

                        {!isConfirmed && (
                              <div className="mt-2 mb-3 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 shadow-sm">
                                    <p className="text-left">正しい削除するフォルダ名を入力してください</p>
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
                                                フォルダを削除すると、そのフォルダに含まれているタグもすべて削除され、
                                                それらのタグに紐づいているユーザーのタグ情報もすべて削除されます。</p>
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


                        <div className="space-y-4 mt-4">
                              {/* 削除対象フォルダの表示 */}
                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 text-left">削除対象のフォルダ</label>
                                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-md border">
                                          <div className="flex items-center">
                                                <i className="fas fa-folder text-blue-600 mr-2"></i>
                                                <span className="text-sm font-medium text-gray-900">{selectedFolderName}</span>
                                          </div>
                                          {selectedFolder?.tag_count && (
                                                <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                                                      {selectedFolder.tag_count}個のタグ
                                                </span>
                                          )}
                                    </div>
                              </div>

                              {/* 確認テキスト入力 */}
                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                                          確認のため、削除するフォルダ名を入力してください <span className="text-red-500">*</span>
                                    </label>
                                    <input 
                                          type="text"
                                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
                                          placeholder={selectedFolderName}
                                          onChange={(e) => setConfirmText(e.target.value)}
                                          value={confirmText}
                                          disabled={isDeleting}
                                    />
                                    <p className="mt-1 text-xs text-gray-500 text-left">
                                          「{selectedFolderName}」と入力してください
                                    </p>
                              </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                              <button 
                                    onClick={(e)=> handleSubmit(e)}
                                    disabled={isDeleting}
                                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                              >
                                    <div className="flex items-center justify-center">
                                          {isDeleting && (
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                          )}
                                          {isDeleting ? '削除中...' : 'フォルダを削除'}
                                    </div>
                              </button>
                              <button 
                                    className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors" 
                                    onClick={() =>  {
                                          resetState()
                                          setErrors([])
                                    }}
                                    disabled={isDeleting}
                              >
                                    キャンセル
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default TagFolderDelete