import { useEffect, useState } from "react"
import CreateBasicInformationModal from "./CreateBasicInformationModal"
import ChooseTagModal from "../../../../tag/components/modal/ChooseTagModal"
import { useCommonContext } from "../../../../../context/CommonContext"
import InflowFolderCreate from "./inflowFolderCreate"
import { useInflowActionCreateContext } from "../../../context/InflowActionCreateContext"
import { useCreateInflowFolder } from "../../../hook/useCreateInflowFolder"
import { useParams } from "react-router-dom"
import { Skeleton } from "@mui/material"
import { useCreateInflowAction } from "../../../hook/useCreateInflowAction"

function CreateInflowActionModal() {
      const {setOpenModal, setModalMenu, errors, successMessage, setErrors} = useCommonContext()
      const {fetchInflowFolder, isFetching} = useCreateInflowFolder()
      const {inflowFolders,inflowActions, setInflowActions} = useInflowActionCreateContext()
      const [showTagModal, setShowTagModal] = useState(false)
      const {createInflowAction, isCreating} = useCreateInflowAction()
      const {id} = useParams()
      useEffect(()=>{
            fetchInflowFolder({"account_id": id})
      },[])

      const handleSubmit = (e) =>{
            e.preventDefault()
            const finalData = {
                  ...inflowActions,
                  account_id: id,
            };

            createInflowAction(finalData)
      }


      return (
            <>
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg w-full max-w-xl max-h-[90vh] overflow-auto shadow-xl">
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
                                    <CreateBasicInformationModal setData={setInflowActions} data={inflowActions} isFetching={isFetching}/>
                                    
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
                                                <div className="mb-6">
                                                      <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">タグ <span className="text-red-500">*</span></h3>
                                                      <button 
                                                            onClick={() => setShowTagModal(true)}
                                                            disabled={isCreating}
                                                            className="p-4 border border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer w-full"
                                                      >
                                                      {inflowActions.tags?.length > 0 ? (
                                                            <div className="flex flex-wrap gap-2">
                                                                  {inflowActions.tags?.map((tag) => (
                                                                              <span 
                                                                              key={tag.id} 
                                                                              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100"
                                                                        >
                                                                        <div 
                                                                              className="w-2.5 h-2.5 rounded-full mr-2"
                                                                              style={{ backgroundColor: tag.tag_color}}
                                                                        />
                                                                        {tag.tag_name}
                                                                        </span>
                                                                  ))}
                                                            </div>
                                                      ) : (
                                                            <p className="text-gray-500 text-sm text-left">クリックしてタグを選択</p>
                                                      )}
                                                      </button>
                                                      <p className="text-xs text-gray-500 mt-1 text-left">タグをクリックして編集</p>
                                                </div>
                                                            

                                                {/* 広告コード選択 */}
                                                <div className="space-y-4">
                                                      <div>
                                                            <label className="block text-sm font-medium text-gray-700 mb-3 text-left">
                                                                  広告コード<span className="text-red-500">*</span>
                                                            </label>
                                                            
                                                            {/* ラジオボタン選択 */}
                                                            <div className="space-y-3">
                                                                  {/* 広告コードありのオプション */}
                                                                  <label className="flex items-center space-x-3 cursor-pointer">
                                                                        <input
                                                                              type="radio"
                                                                              name="adCodeOption"
                                                                              value="with_code"
                                                                              checked={inflowActions.ad_code_option === "with_code"}
                                                                              onChange={(e) => {
                                                                                    setInflowActions((prev) => ({
                                                                                          ...prev,
                                                                                          ad_code_option: e.target.value,
                                                                                          ad_code: prev.ad_code || "" // 既存の値を保持
                                                                                    }))
                                                                              }}
                                                                              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-gray-700">広告コードあり</span>
                                                                  </label>
                                                                  
                                                                  {/* 広告コード入力フィールド（条件付き表示） */}
                                                                  {inflowActions.ad_code_option === "with_code" && (
                                                                        <div className="ml-7 mt-2">
                                                                              <input
                                                                                    type="text"
                                                                                    value={inflowActions.ad_code ?? ""}
                                                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                                                    placeholder="aa001"
                                                                                    onChange={(e) => {
                                                                                          setInflowActions((prev) => ({
                                                                                                ...prev,
                                                                                                ad_code: e.target.value
                                                                                          }))
                                                                                    }}
                                                                              />
                                                                        </div>
                                                                  )}
                                                                  
                                                                  {/* 広告コードなしのオプション */}
                                                                  <label className="flex items-center space-x-3 cursor-pointer">
                                                                        <input
                                                                              type="radio"
                                                                              name="adCodeOption"
                                                                              value="no_code"
                                                                              checked={inflowActions.ad_code_option === "no_code"}
                                                                              onChange={(e) => {
                                                                                    setInflowActions((prev) => ({
                                                                                          ...prev,
                                                                                          ad_code_option: e.target.value,
                                                                                          ad_code: null // 広告コードなしの場合はnullに設定
                                                                                    }))
                                                                              }}
                                                                              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-gray-700">広告コードなし(デフォルト)</span>
                                                                  </label>
                                                            </div>
                                                            
                                                            <p className="text-xs text-gray-500 mt-2 text-left">
                                                                  広告コードの有無を選択してください
                                                            </p>
                                                      </div>
                                                </div>

                                                {/* フォルダ選択 */}
                                                {inflowActions.ad_code_option === "with_code" && (
                                                      <div className="space-y-4">
                                                            <div>
                                                                  <label className="block text-sm font-medium text-gray-700 mb-2 text-left">フォルダ選択 <span className="text-red-500">*</span></label>
                                                                  <select
                                                                        value={inflowActions.inflow_folder_id ?? ""}
                                                                        onChange={(e)=>{
                                                                              setInflowActions((prev)=>({
                                                                                    ...prev,
                                                                                    inflow_folder_id: e.target.value
                                                                              }))
                                                                        }}
                                                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" style={{ maxHeight: '200px', overflowY: 'auto' }}
                                                                  >
                                                                        <option value="">フォルダを選択してください</option>
                                                                        {inflowFolders.map(folder => (
                                                                              <option key={folder.id} value={folder.id}>
                                                                              {folder.inflow_folder}
                                                                        </option>
                                                                        ))}
                                                                  </select>
                                                            </div>
                                                      
                                                            <InflowFolderCreate/>
                                                      </div>
                                                )}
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
                                                      onClick={(e)=> handleSubmit(e)}
                                                      disabled={isCreating}
                                                      className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                                                >
                                                      <div className="flex items-center justify-center">
                                                            {isCreating&&(
                                                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                            )}
                                                            
                                                            作成
                                                      </div>
                                                </button>
                                                <button className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                                                      onClick={()=> {
                                                            setOpenModal(false)
                                                            setModalMenu("")
                                                            setErrors([])
                                                      }}>
                                                      キャンセル
                                                </button>
                                          </>
                                    )}
                              </div>
                        </div>
                  </div>

                  {/* タグ選択モーダル */}
                  {showTagModal && <ChooseTagModal  setShowTagModal={setShowTagModal} setData={setInflowActions} selectedTags={inflowActions["tags"]}/>}
            </>
      )
}

export default CreateInflowActionModal