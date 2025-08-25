import React, { useEffect, useState } from 'react'
import { useUserContext } from '../../context/UserContext'
import ChooseTagModal from "./../../../tag/components/modal/ChooseTagModal"
import { useUserEditFetch } from '../../hook/useUserEditFetch'
import { useParams } from 'react-router-dom'
import { useCommonContext } from '../../../../context/CommonContext'



// ユーザー編集モーダル
function UserEditModal() {
      const id = useParams()
      const [showTagModal, setShowTagModal] = useState(false)
      const {errors, setOpenModal, setModalMenu, setErrors} = useCommonContext()
      const {mutate, isPending} = useUserEditFetch()
      const {selectedUser} = useUserContext()
      const [editedUser, setEditedUser] = useState({
            "account_id" : id,
            "id" : selectedUser?.id ?? "",
            "line_name" : selectedUser.line_name ?? "",
            "notes" : selectedUser.chat_user_details?.notes ?? "",
            "tags": selectedUser.tag_users.map(tag => ({
                  id: tag.tag_id,
                  tag_name: tag.tag?.tag_name ?? null,
                  tag_color: tag.tag?.tag_color ?? null
            }))
      })

      const handleSubmit = (e) =>{
            e.preventDefault()
            mutate(editedUser)
      }

      return (
            <>
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg w-full max-w-xl max-h-[90vh] overflow-auto shadow-xl">
                              {/* ヘッダー */}
                              <div className="p-4 border-b flex items-center justify-between bg-gray-50">
                                    <h2 className="text-lg font-semibold">ユーザー情報を編集</h2>
                                    <button className="text-gray-400 hover:text-gray-600" disabled={isPending} onClick={()=> {
                                          setOpenModal(false)
                                          setModalMenu("")
                                          setErrors([])
                                    }}>
                                          <i className="fas fa-times text-lg"></i>
                                    </button>
                              </div>

                              {/* コンテンツ */}
                              <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 140px)' }}>
                                    {errors?.length > 0 && (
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
                                    {/* 基本情報 */}
                                    <div className="mb-6 mt-6">
                                          <div className="space-y-4">
                                                <div>
                                                      <label className="block text-sm font-medium text-gray-700 mb-1 text-left">名前 <span className="text-red-500">*</span></label>
                                                      <input
                                                            type="text"
                                                            value={editedUser.line_name}
                                                            disabled={isPending}
                                                            onChange={(e) => setEditedUser({...editedUser, line_name: e.target.value})}
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                            placeholder="例: 田中太郎"
                                                      />
                                                </div>
                                          </div>
                                    </div>

                                    {/* タグセクション */}
                                    <div className="mb-6">
                                          <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">タグ <span className="text-red-500">*</span></h3>
                                          <button 
                                                onClick={() => setShowTagModal(true)}
                                                disabled={isPending}
                                                className="p-4 border border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer w-full"
                                          >
                                          {editedUser.tags.length > 0 ? (
                                                <div className="flex flex-wrap gap-2">
                                                      {editedUser.tags.map((tag) => (
                                                            <span key={tag.id} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100">
                                                                  <div className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: tag.tag_color }}/>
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

                                    {/* メモ */}
                                    <div className="mb-6">
                                          <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">メモ</h3>
                                          <textarea
                                                disabled={isPending}
                                                value={editedUser.notes}
                                                onChange={(e) => setEditedUser({...editedUser, notes: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                rows="4"
                                                placeholder="ユーザーに関するメモを入力..."
                                          />
                                    </div>
                              </div>

                              {/* フッター */}
                              <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
                                    <button 
                                          onClick={(e)=> handleSubmit(e)}
                                          disabled={isPending}
                                          className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                                    >
                                          <div className="flex items-center justify-center">
                                                {isPending&&(
                                                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                )}
                                                
                                                {isPending ? '更新中...' : '更新'}
                                          </div>
                                    </button>
                                    <button className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors" disabled={isPending} 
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
                  {showTagModal && <ChooseTagModal setShowTagModal={setShowTagModal} setData={setEditedUser} selectedTags={editedUser["tags"]}/>}
            </>
      )
}


export default UserEditModal