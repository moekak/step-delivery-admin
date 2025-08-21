import { useState } from "react"
import CreateBasicInformationModal from "./CreateBasicInformationModal"
import ChooseTagModal from "../../../../tag/components/modal/ChooseTagModal"
import { useCommonContext } from "../../../../../context/CommonContext"
import { useParams } from "react-router-dom"
import { useInflowActionCreateContext } from "../../../context/InflowActionCreateContext"
import InflowFolderCreate from "./inflowFolderCreate"
import { useEditInflowAction } from "../../../hook/useEditInflowAction"
import { useInflowActionContext } from "../../../context/InflowActionContext"

function EditInflowActionModal() {
      const {updateInflowAction, isUpdating} = useEditInflowAction()
      const [showTagModal, setShowTagModal] = useState(false)
      const {setOpenModal, setModalMenu, errors, setErrors} = useCommonContext()
      const {id} = useParams()
      const {selectedInflowAction, setSelectedInflowAction} = useInflowActionContext()
      const {inflowFolders} = useInflowActionCreateContext()
      const [editInflowAction, setEditInflowAction] = useState({
            "action_name" : selectedInflowAction["action_name"],
            "ad_code" : selectedInflowAction["ad_code"],
            "inflow_folder_id" : selectedInflowAction["inflow_folder_id"],
            "account_id" : id,
            "tags": selectedInflowAction["inflow_action_tags"].reduce((acc, current)=>{
                  acc.push({"id": current["tag_id"], "tag_name": current.tag.tag_name, "tag_color": current.tag.tag_color})
                  return acc
            },[]),
            "id": selectedInflowAction["id"]
      })

      const handleSubmit = (e) =>{
            e.preventDefault()
            updateInflowAction(editInflowAction)
      }


      return (
            <>
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg w-full max-w-xl max-h-[90vh] overflow-auto shadow-xl">
                              <div className="p-4 border-b flex items-center justify-between bg-gray-50">
                                    <h2 className="text-lg font-semibold">流入アクション編集</h2>
                                    <button className="text-gray-400 hover:text-gray-600" 
                                          onClick={()=> {
                                                setOpenModal(false)
                                                setModalMenu("")
                                          }}
                                    >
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
                              <div className="space-y-6 p-6">
                                    {/* 基本情報 */}
                                    <CreateBasicInformationModal setData={setEditInflowAction} data={editInflowAction} isFetching={false}/>
                                    
                                    {/* タグセクション */}
                                    <div className="mb-6">
                                          <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">タグ <span className="text-red-500">*</span></h3>
                                          <button 
                                                onClick={() => setShowTagModal(true)}
                                                disabled={isUpdating}
                                                className="p-4 border border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer w-full"
                                          >
                                          {editInflowAction.tags?.length > 0 ? (
                                                <div className="flex flex-wrap gap-2">
                                                      {editInflowAction.tags?.map((tag) => (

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
                                                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                                                      広告コード<span className="text-red-500">*</span>
                                                </label>
                                                <input
                                                      type="text"
                                                      value={editInflowAction.ad_code ?? ""}
                                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                      placeholder="aa001"
                                                      onChange={(e)=>{
                                                            setEditInflowAction((prev)=>({
                                                                  ...prev,
                                                                  ad_code: e.target.value
                                                            }))
                                                      }}
                                                />
                                          </div>
                                    </div>

                                    {/* フォルダ選択 */}
                                    <div className="space-y-4">
                                          <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">フォルダ選択 <span className="text-red-500">*</span></label>
                                                <select
                                                      value={editInflowAction.inflow_folder_id ?? ""}
                                                      onChange={(e)=>{
                                                            setEditInflowAction((prev)=>({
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
                              </div>
                               {/* フッター */}
                              <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
                                    <button 
                                          onClick={(e)=> handleSubmit(e)}
                                          disabled={isUpdating}
                                          className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                                    >
                                          <div className="flex items-center justify-center">
                                                {isUpdating&&(
                                                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                )}
                                                
                                                更新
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
                              </div>
                        </div>
                  </div>

                  {/* タグ選択モーダル */}
                  {showTagModal && <ChooseTagModal  setShowTagModal={setShowTagModal} setData={setEditInflowAction} selectedTags={editInflowAction.tags}/>}
            </>
      )
}

export default EditInflowActionModal