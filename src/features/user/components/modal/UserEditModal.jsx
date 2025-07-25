import React, { useEffect, useState } from 'react'
import { useUserContext } from '../../context/UserContext'
import ChooseTagModal from "./../../../tag/components/modal/ChooseTagModal"



// ユーザー編集モーダル
function UserEditModal() {
      const [showTagModal, setShowTagModal] = useState(false)
      const {selectedUser} = useUserContext()
      const [editedUser, setEditedUser] = useState({
            "id" : selectedUser.id ?? "",
            "line_name" : selectedUser.line_name ?? "",
            "notes" : selectedUser.notes ?? "",
            "tags": selectedUser.tag_users.map(tag => ({
                  id: tag.tag_id,
                  tag_name: tag.tag?.tag_name ?? null,
                  tag_color: tag.tag?.tag_color ?? null
            }))
      })

      useEffect(()=>{
            console.log(editedUser); 
      }, [editedUser])

      return (
            <>
                  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-xl">
                              {/* ヘッダー */}
                              <div className="p-4 border-b flex items-center justify-between bg-gray-50">
                                    <h2 className="text-lg font-semibold">ユーザー情報を編集</h2>
                                    <button className="text-gray-400 hover:text-gray-600">
                                          <i className="fas fa-times text-lg"></i>
                                    </button>
                              </div>

                              {/* コンテンツ */}
                              <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 140px)' }}>
                                    {/* 基本情報 */}
                                    <div className="mb-6">
                                          <div className="space-y-4">
                                                <div>
                                                      <label className="block text-sm font-medium text-gray-700 mb-1 text-left">名前 <span className="text-red-500">*</span></label>
                                                      <input
                                                            type="text"
                                                            value={editedUser.line_name}
                                                            onChange={(e) => setEditedUser({...editedUser, line_name: e.target.value})}
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                            placeholder="例: 田中太郎"
                                                      />
                                                </div>
                                          </div>
                                    </div>

                                    {/* タグセクション */}
                                    <div className="mb-6">
                                          <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">タグ</h3>
                                          <div 
                                                onClick={() => setShowTagModal(true)}
                                                className="p-4 border border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer"
                                          >
                                          {selectedUser.tag_users.length > 0 ? (
                                                <div className="flex flex-wrap gap-2">
                                                      {selectedUser.tag_users.map((tag) => (
                                                            <span key={tag.id} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100">
                                                                  <div className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: tag.tag.tag_color }}/>
                                                                  {tag.tag.tag_name}
                                                            </span>
                                                      ))}
                                                </div>
                                          ) : (
                                                <p className="text-gray-500 text-sm">クリックしてタグを選択</p>
                                          )}
                                          </div>
                                          <p className="text-xs text-gray-500 mt-1">タグをクリックして編集</p>
                                    </div>

                                    {/* メモ */}
                                    <div className="mb-6">
                                          <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">メモ</h3>
                                          <textarea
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
                                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors">キャンセル</button>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">保存</button>
                              </div>
                        </div>
                  </div>

                  {/* タグ選択モーダル */}
                  {showTagModal && <ChooseTagModal setShowTagModal={setShowTagModal} setEditedUser={setEditedUser} editedUser={editedUser}/>}
            </>
      )
}


export default UserEditModal