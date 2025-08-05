import { useEffect, useState } from "react"
import CreateBasicInformationModal from "./CreateBasicInformationModal"
import ChooseTagModal from "../../../../tag/components/modal/ChooseTagModal"
import { useCommonContext } from "../../../../../context/CommonContext"
import InflowFolderCreate from "./inflowFolderCreate"
import { useInflowActionCreateContext } from "../../../context/InflowActionCreateContext"
import { useCreateInflowFolder } from "../../../hook/useCreateInflowFolder"
import { useParams } from "react-router-dom"
import { Skeleton } from "@mui/material"

function CreateInflowActionModal() {
      const {setOpenModal, setModalMenu, errors, successMessage} = useCommonContext()
      const {fetchInflowFolder, isFetching} = useCreateInflowFolder()
      const {inflowFolders} = useInflowActionCreateContext()
      const [showTagModal, setShowTagModal] = useState(false)
      const {id} = useParams()
      const [newAction, setNewAction] = useState({
            actionName: '',
            actionCode: '',
            selectedTags: [
                  { id: 1, name: 'VIP', color: '#7c3aed' },
                  { id: 3, name: '新規顧客', color: '#059669' }
            ],
            adCode: '',
            folderId: '',
            status: ''
      })

      useEffect(()=>{
            fetchInflowFolder({"account_id": id})
      },[])

      // const folders = [
      //       { id: 1, name: '2024年春キャンペーン', color: '#7c3aed' },
      //       { id: 2, name: 'SNS広告', color: '#2563eb' },
      //       { id: 3, name: 'リターゲティング', color: '#059669' }
      // ]

      return (
            <>
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg w-full max-w-xl max-h-[90vh] overflow-hidden shadow-xl">
                              <div className="p-4 border-b flex items-center justify-between bg-gray-50">
                                    <h2 className="text-lg font-semibold">新規アクション作成</h2>
                                    <button className="text-gray-400 hover:text-gray-600" onClick={()=> {
                                          setOpenModal(false)
                                          setModalMenu("")
                                    }}>
                                          <i className="fas fa-times text-lg"></i>
                                    </button>
                              </div>
                              {errors.length > 0 && (
                                    <div className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 shadow-sm mx-6 mt-6">
                                          <ul className="list-disc pl-5 space-y-1">
                                                {errors.map((error, index) => (
                                                      <li key={index} className="text-left">
                                                            {error}
                                                      </li>
                                                ))}
                                          </ul>
                                    </div>

                              )}
                              {(successMessage !== "") && (
                                    <div className="rounded-md border border-green-300 bg-green-50 p-4 text-sm text-green-800 shadow-sm mx-6 mt-6">
                                          <ul className="list-disc pl-5 space-y-1">
                                                <li className="text-left">{successMessage}</li>
                                          </ul>
                                    </div>
                              )}
                  
                              <div className="space-y-6 p-6">
                                    {/* 基本情報 */}
                                    <CreateBasicInformationModal isFetching={isFetching}/>
                                    
                                    {isFetching ? (
                                          <>
                                                {/* タグセクションのSkeleton */}
                                                <div className="space-y-4">
                                                      <Skeleton variant="text" width="25%" height={20} />
                                                      <Skeleton variant="rounded" width="100%" height={60} sx={{ borderRadius: '8px' }} />
                                                      <Skeleton variant="text" width="40%" height={16} />
                                                </div>

                                                {/* 広告コード選択のSkeleton */}
                                                <div className="space-y-4">
                                                      <Skeleton variant="text" width="20%" height={20} sx={{ marginBottom: '8px' }} />
                                                      <Skeleton variant="rounded" width="100%" height={40} sx={{ borderRadius: '6px' }} />
                                                </div>

                                                {/* フォルダ選択のSkeleton */}
                                                <div className="space-y-4">
                                                      <Skeleton variant="text" width="25%" height={20} sx={{ marginBottom: '8px' }} />
                                                      <Skeleton variant="rounded" width="100%" height={40} sx={{ borderRadius: '6px' }} />
                                                      <Skeleton variant="rounded" width="100%" height={40} sx={{ borderRadius: '6px' }} />
                                                </div>
                                          </>
                                    ) : (
                                          <>
                                                {/* タグセクション */}
                                                <div className="space-y-4">
                                                      <label className="block text-sm font-medium text-gray-700 text-left">
                                                            タグ選択 <span className="text-red-500">*</span>
                                                      </label>
                                                      <div onClick={() => setShowTagModal(true)}>
                                                            <div className="p-4 border border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer w-full">
                                                                  <div className="flex flex-wrap gap-2">
                                                                        {newAction.selectedTags.map((tag) => (
                                                                              <span 
                                                                                    key={tag.id} 
                                                                                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100"
                                                                              >
                                                                              <div 
                                                                                    className="w-2.5 h-2.5 rounded-full mr-2"
                                                                                    style={{ backgroundColor: tag.color }}
                                                                              />
                                                                              {tag.name}
                                                                              </span>
                                                                        ))}
                                                                  </div>
                                                            </div>
                                                            <p className="text-xs text-gray-500 text-left mt-1">
                                                                  {newAction.selectedTags.length > 0 ? "クリックして編集" :"リックしてタグを選択してください" }
                                                            </p>
                                                      </div>
                                                </div>

                                                {/* 広告コード選択 */}
                                                <div className="space-y-4">
                                                      <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                                                                  広告コード<span className="text-red-500">*</span>
                                                            </label>
                                                            <input
                                                                  type="text"
                                                                  //     value={newAction.actionName}
                                                                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                                  placeholder="aa001"
                                                            />
                                                      </div>
                                                </div>

                                                {/* フォルダ選択 */}
                                                <div className="space-y-4">
                                                      <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-2 text-left">フォルダ選択</label>
                                                            <select
                                                                  value={newAction.folderId}
                                                                  onChange={(e) => setNewAction({...newAction, folderId: e.target.value})}
                                                                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                            >
                                                                  <option value="">フォルダを選択してください（任意）</option>
                                                                  {inflowFolders.map(folder => (
                                                                        <option key={folder.id} value={folder.id}>
                                                                        {folder.inflow_folder}
                                                                  </option>
                                                                  ))}
                                                            </select>
                                                      </div>
                                                
                                                      {/* 選択中のフォルダ表示 */}
                                                      {newAction.folderId && (
                                                            <div className="mt-3">
                                                                  {(() => {
                                                                        const selectedFolder = inflowFolders.find(f => f.id === parseInt(newAction.folderId))
                                                                        return selectedFolder ? (
                                                                              <div className="flex items-center p-3 bg-gray-50 rounded-md">
                                                                                    <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: selectedFolder.color }}/>
                                                                                    <span className="text-sm font-medium text-gray-900">{selectedFolder.name}</span>
                                                                              </div>
                                                                        ) : null
                                                                  })()}
                                                            </div>
                                                      )}
                                                      <InflowFolderCreate/>
                                                </div>
                                          </>
                                    )}
                              </div>
                               {/* フッター */}
                              <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
                                    {isFetching ? (
                                          <>
                                                <Skeleton 
                                                      variant="rounded" 
                                                      width="50%" 
                                                      height={40} 
                                                      sx={{ borderRadius: '6px' }}
                                                />
                                                <Skeleton
                                                      variant="rounded" 
                                                      width="50%" 
                                                      height={40} 
                                                      sx={{ borderRadius: '6px' }}
                                                />
                                          </>
                                    ) : (
                                          <>
                                                <button 
                                                      // onClick={(e)=> handleSubmit(e)}
                                                      // disabled={isPending}
                                                      className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                                                >
                                                      <div className="flex items-center justify-center">
                                                            {/* {isPending&&(
                                                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                            )} */}
                                                            
                                                            作成
                                                      </div>
                                                </button>
                                                <button className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                                                      onClick={()=> {
                                                            setOpenModal(false)
                                                            setModalMenu("")
                                                      }}>
                                                      キャンセル
                                                </button>
                                          </>
                                    )}
                              </div>
                        </div>
                  </div>

                  {/* タグ選択モーダル */}
                  {showTagModal && <ChooseTagModal  setShowTagModal={setShowTagModal}/>}
            </>
      )
}

export default CreateInflowActionModal