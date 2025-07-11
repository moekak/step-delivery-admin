import React from 'react'
import SearchTagModal from './SearchTagModal'
import InflowTagList from './InflowTagList'
import { useInflowActionContext } from '../../../context/InflowActionContext'

function ChooseTagModal() {
      const {tags, newAction, setNewAction, filteredTagsForSelection, displayedTags,tagSearchQuery,showAllTags, setShowAllTags  } = useInflowActionContext()
      return (
            <div className="space-y-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-left">タグ選択<span className="text-red-500">*</span></label>
                  
                  {/* 選択済みタグ表示 */}
                  {newAction.selectedTags.length > 0 && (
                        <div className="p-3 bg-blue-50 rounded-md">
                              <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-700">選択済みタグ ({newAction.selectedTags.length}個)</span>
                                    <button type="button" onClick={() => setNewAction({...newAction, selectedTags: []})} className="text-xs text-red-600 hover:text-red-800">全て削除</button>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                    {newAction.selectedTags.map(tagId => {
                                          const tag = tags.find(t => t.id === tagId)
                                          return tag ? (
                                                <div key={tag.id} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white border" style={{ borderColor: tag.color, color: tag.color }}>
                                                      <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: tag.color }}/>
                                                            {tag.name}
                                                            <button type="button" 
                                                                  onClick={() => {
                                                                        const newTags = newAction.selectedTags.filter(t => t !== tag.id)
                                                                        setNewAction({...newAction, selectedTags: newTags})
                                                                  }}
                                                                  className="ml-1 text-gray-400 hover:text-gray-600"
                                                            >
                                                            ×
                                                            </button>
                                                </div>
                                          ) : null
                                    })}
                              </div>
                        </div>
                  )}

                  {/* タグ検索 */}
                  <SearchTagModal/>

                  {/* 検索結果表示 */}
                  {tagSearchQuery && (
                        <div className="text-sm text-gray-600">{filteredTagsForSelection.length}件のタグが見つかりました</div>
                  )}

                  {/* タグ一覧 */}
                  <InflowTagList/>

                  {/* もっと見る/折りたたむボタン */}
                  {!tagSearchQuery && filteredTagsForSelection.length > 10 && (
                        <div className="text-center">
                              <button type="button" onClick={() => setShowAllTags(!showAllTags)} className="text-sm text-blue-600 hover:text-blue-800">
                                    {showAllTags  ? `折りたたむ`  : `他${filteredTagsForSelection.length - 10}個のタグを表示` }
                              </button>
                        </div>
                  )}

                   {/* 選択操作ボタン */}
                  <div className="flex gap-2">
                        <button type="button" className="text-xs text-blue-600 hover:text-blue-800 px-2 py-1 border border-blue-200 rounded"
                              onClick={() => {
                                    const allVisibleTagIds = displayedTags.map(tag => tag.id)
                                    const newTags = [...new Set([...newAction.selectedTags, ...allVisibleTagIds])]
                                    setNewAction({...newAction, selectedTags: newTags})
                              }}
                        >
                              表示中を全選択
                        </button>
                        <button type="button" className="text-xs text-gray-600 hover:text-gray-800 px-2 py-1 border border-gray-200 rounded"
                              onClick={() => {
                                    const visibleTagIds = displayedTags.map(tag => tag.id)
                                    const newTags = newAction.selectedTags.filter(tagId => !visibleTagIds.includes(tagId))
                                    setNewAction({...newAction, selectedTags: newTags})
                              }}
                        >
                              表示中を全解除
                        </button>
                  </div>
            </div>
      )
}

export default ChooseTagModal