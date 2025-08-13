import { useEffect, useState } from 'react'
import { useTagFetch } from '../../hook/useTagFetch'
import { useTagCommonContext } from '../../context/TagCommonContext'
import { Skeleton } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { useCommonContext } from '../../../../context/CommonContext'

function ChooseTagModal({setShowTagModal, setData = null, selectedTags = []}) {
      const {mutate, isPending} = useTagFetch()
      const {tags, originalTags, setTags} = useTagCommonContext()
      const [searchQuery, setSearchQuery] = useState("")
      const {setOpenModal, setModalMenu, token} = useCommonContext()
      const navigate = useNavigate();
      const {id} = useParams()


      useEffect(()=>{
            mutate()
      }, [])

      
      console.log(selectedTags);
      
      // 検索機能
      useEffect(()=>{
            const results = originalTags.filter(t => t.tag_name.toLowerCase().includes(searchQuery.toLowerCase()))
            searchQuery.length == 0 ? setTags(originalTags) : setTags(results)
      }, [searchQuery])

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
                                                      value={searchQuery}
                                                      className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                                                      onChange={(e) => setSearchQuery(e.target.value)}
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
                                                      <span className="text-sm font-medium text-gray-700">選択済みタグ ({selectedTags ? selectedTags.length : 0}個)</span>
                                                      <button className="text-xs text-red-600 hover:text-red-800"
                                                      onClick={() => {
                                                            setData(prev => ({
                                                                  ...prev,
                                                                  tags: []
                                                            }))
                                                      }}>全て削除</button>
                                                </div>
                                                <div className="flex flex-wrap gap-1">
                                                      {selectedTags && selectedTags.map((tag) => {
                                                            return (
                                                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white border" style={{ borderColor: tag.tag_color, color: tag.tag_color}}>
                                                                        <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: tag.tag_color }}/>
                                                                              {tag.tag_name}
                                                                        <button className="ml-1 text-gray-400 hover:text-gray-600"
                                                                              onClick={() => {
                                                                                    setData((prev) => {
                                                                                          const prevTags = prev.tags
                                                                                          const updatedTags = prevTags.filter(t => t.id !== tag.id)

                                                                                          return {
                                                                                                ...prev,
                                                                                                tags: updatedTags
                                                                                          }
                                                                                    })
                                                                              }}>×
                                                                        </button>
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
                                                (() => {
                                                      // 検索フィルタリング
                                                      const filteredTags = tags.filter(tag => 
                                                            tag.tag_name.toLowerCase().includes(searchQuery.toLowerCase())
                                                      );


                                                      console.log(filteredTags);
                                                      
                                                      
                                                      if(tags.length == 0 && searchQuery == ""){
                                                            return (
                                                                  <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                                                                        <i className="fas fa-search text-3xl mb-3 text-gray-300"></i>
                                                                        <p className="text-sm font-medium mb-1">タグがまだありません</p>
                                                                        <p className="text-xs text-gray-400 text-center">
                                                                              最初のタグを作成して、ユーザーを整理しましょう。
                                                                        </p>
                                                                        <button 
                                                                              className="mt-3 text-xs text-blue-600 hover:text-blue-800　inline-flex items-center"
                                                                              onClick={() => {
                                                                                    navigate(`/tag/${id}?token=${token}`);
                                                                                    setOpenModal(true)
                                                                                    setModalMenu("tagCreate")
                                                                              }}
                                                                        >
                                                                              <i class="fas fa-plus mr-2"></i>
                                                                              新規タグ作成
                                                                        </button>

                                                                  </div>
                                                            );
                                                      }

                                                      // 検索結果が空の場合
                                                      if (filteredTags.length === 0) {
                                                            return (
                                                                  <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                                                                        <i className="fas fa-search text-3xl mb-3 text-gray-300"></i>
                                                                        <p className="text-sm font-medium mb-1">検索結果が見つかりません</p>
                                                                        <p className="text-xs text-gray-400 text-center">
                                                                              {searchQuery ? `「${searchQuery}」に一致するタグがありません` : 'タグが登録されていません'}
                                                                        </p>
                                                                        {searchQuery && (
                                                                              <button 
                                                                                    className="mt-3 text-xs text-blue-600 hover:text-blue-800"
                                                                                    onClick={() => setSearchQuery('')}
                                                                              >
                                                                                    検索をクリア
                                                                              </button>
                                                                        )}
                                                                  </div>
                                                            );
                                                      }
                                                      // 実際のタグリスト
                                                      return filteredTags.map(tag => (
                        
                                                            <label key={tag.id} className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer">
                                                                  <input 
                                                                        type="checkbox" 
                                                                        className="mr-3" 
                                                                        defaultChecked={selectedTags && selectedTags.map(tag => tag.id).includes(tag.id)} 
                                                                        checked={selectedTags && selectedTags.map(tag => tag.id).includes(tag.id)} 
                                                                        onChange={(e) => {
                                                                              const isChecked = e.target.checked;
                                                                              setData(prev => {
                                                                                    const prevTags = prev.tags || [];
                                                                                    const updatedTags = isChecked 
                                                                                          ? [...prevTags, {"id": tag.id, "tag_name": tag.tag_name, "tag_color": tag.tag_color}] 
                                                                                          : prevTags.filter(t => t.id !== tag.id); 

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
                                                      ));
                                                })()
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
                                                onClick={()=>{
                                                      setShowTagModal(false)
                                                }}
                                                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
                                          >
                                                キャンセル
                                          </button>
                                          <button 
                                                onClick={() => setShowTagModal(false)}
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