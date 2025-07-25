import React, { useEffect, useState } from 'react'
import { useTagFetch } from '../../hook/useTagFetch'
import { useTagCommonContext } from '../../context/TagCommonContext'
import { Skeleton } from '@mui/material'
import { useUserContext } from '../../../user/context/UserContext'

function ChooseTagModal({setShowTagModal, setEditedUser, editedUser}) {
      const {mutate, isPending} = useTagFetch()
      const {tags} = useTagCommonContext()
      const [allTags, setAllTags] = useState([])
      const {selectedUser} = useUserContext()

      // tagsが更新されたときにallTagsを更新
      useEffect(() => {
            if (tags && Object.keys(tags).length > 0) {
                  const flatTags = Object.entries(tags).reduce((accumulator, [folderName, tagList]) => {
                        accumulator.push(...tagList)
                        return accumulator
                  }, [])
                  setAllTags(flatTags)
            }
      }, [tags])

      console.log(editedUser["tags"]);
      


      useEffect(()=>{
            mutate()
      }, [])

      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
                  <div className="bg-white rounded-lg w-full max-w-md max-h-[80vh] overflow-hidden shadow-xl">
                        {/* ヘッダー */}
                        <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
                              <h3 className="text-lg font-semibold">タグを選択</h3>
                              <button 
                                    className="text-gray-400 hover:text-gray-600"
                                    onClick={() => setShowTagModal(false)}
                              >
                                    <i className="fas fa-times text-lg"></i>
                              </button>
                        </div>

                        {/* コンテンツ */}
                        <div className="p-4">
                              {/* 検索 */}
                              <div className="relative mb-4">
                                    {isPending ? (
                                          <Skeleton variant="rectangular" width="100%" height={36} />
                                    ) : (
                                          <>
                                                <input
                                                      type="text"
                                                      placeholder="タグを検索..."
                                                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                />
                                                <i className="fas fa-search absolute right-3 top-2.5 text-gray-400"></i>
                                          </>
                                    )}
                              </div>

                              {/* 選択済みタグ */}
                              <div className="mb-4 p-3 bg-blue-50 rounded-md">
                                    {isPending ? (
                                          <>
                                                <div className="flex items-center justify-between mb-2">
                                                      <Skeleton variant="text" width={120} height={16} />
                                                      <Skeleton variant="text" width={60} height={16} />
                                                </div>
                                                <div className="flex flex-wrap gap-1">
                                                      {[...Array(3)].map((_, index) => (
                                                            <Skeleton 
                                                                  key={index} 
                                                                  variant="rectangular" 
                                                                  width={80} 
                                                                  height={24} 
                                                                  style={{ borderRadius: '12px' }}
                                                            />
                                                      ))}
                                                </div>
                                          </>
                                    ) : (
                                          <>
                                                <div className="flex items-center justify-between mb-2">
                                                      <span className="text-sm font-medium text-gray-700">選択済みタグ ({selectedUser.tag_users.length}個)</span>
                                                      <button className="text-xs text-red-600 hover:text-red-800">全て削除</button>
                                                </div>
                                                <div className="flex flex-wrap gap-1">
                                                      {editedUser["tags"].map((tag)=>{
                                                            console.log(tag);
                                                            
                                                            return (
                                                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white border" style={{ borderColor: tag.tag_color, color: tag.tag_color}}>
                                                                        <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: tag.tag_color }}/>
                                                                              {tag.tag_name}
                                                                        <button className="ml-1 text-gray-400 hover:text-gray-600">×</button>
                                                                  </span>
                                                            )
                                                      })}
                                                </div>
                                          </>
                                    )}
                              </div>

                              {/* タグリスト */}
                              <div className="max-h-[40vh] overflow-y-auto border border-gray-200 rounded-md p-2">
                                    <div className="space-y-1">
                                          {isPending ? (
                                                // スケルトンローダー
                                                [...Array(8)].map((_, index) => (
                                                      <div key={index} className="flex items-center p-2 rounded">
                                                            <Skeleton variant="rectangular" width={16} height={16} className="mr-3" />
                                                            <div className="flex items-center flex-1">
                                                                  <Skeleton variant="circular" width={12} height={12} className="mr-2" />
                                                                  <Skeleton variant="text" width={100} height={16} />
                                                            </div>
                                                            <Skeleton variant="text" width={40} height={16} />
                                                      </div>
                                                ))
                                          ) : (
                                                // 実際のタグリスト
                                                allTags.map(tag => (
                                                      <label key={tag.id} className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer">
                                                            <input type="checkbox" className="mr-3" defaultChecked={selectedUser.tag_users.map(tag=> tag.tag_id).includes(tag.id)} 
                                                                  onChange={(e) => {
                                                                        const isChecked = e.target.checked;
                                                                        setEditedUser(prev => {
                                                                              const prevTags = prev.tags || [];
                                                                              const updatedTags = isChecked ? [...prevTags, tag.id] : prevTags.filter(t => t !== tag.id); 

                                                                              return {
                                                                                    ...prev,
                                                                                    tags: updatedTags
                                                                              };
                                                                        });
                                                                  }}
                                                            />
                                                            <div className="flex items-center flex-1">
                                                                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: tag.tag_color}} />
                                                                  <span className="text-sm">{tag.tag_name}</span>
                                                            </div>
                                                            <span className="text-xs text-gray-500">{tag.tag_user.length ?? 0}人</span>
                                                      </label>
                                                ))
                                          )}
                                    </div>
                              </div>
                        </div>

                        {/* フッター */}
                        <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
                              {isPending ? (
                                    <>
                                          <Skeleton variant="rectangular" width={80} height={36} />
                                          <Skeleton variant="rectangular" width={100} height={36} />
                                    </>
                              ) : (
                                    <>
                                          <button 
                                                onClick={() => setShowTagModal(false)}
                                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
                                          >
                                                キャンセル
                                          </button>
                                          <button 
                                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                                          >
                                                選択を確定
                                          </button>
                                    </>
                              )}
                        </div>
                  </div>
            </div>
      )
}

export default ChooseTagModal