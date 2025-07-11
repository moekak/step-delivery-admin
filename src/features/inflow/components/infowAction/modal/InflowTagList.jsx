import React from 'react'
import { useInflowActionContext } from '../../../context/InflowActionContext'

function InflowTagList() {
      const {displayedTags, newAction, setNewAction} = useInflowActionContext()
      return (
            <div className="max-h-60 overflow-y-auto border border-gray-200 rounded-md">
                  {displayedTags.length > 0 ? (
                        <div className="divide-y divide-gray-100">
                              {displayedTags.map(tag => (
                                    <label key={tag.id} className="flex items-center p-3 hover:bg-gray-50 cursor-pointer">
                                          <input
                                                type="checkbox"
                                                checked={newAction.selectedTags.includes(tag.id)}
                                                onChange={(e) => {
                                                const newTags = e.target.checked
                                                      ? [...newAction.selectedTags, tag.id]
                                                      : newAction.selectedTags.filter(t => t !== tag.id)
                                                setNewAction({...newAction, selectedTags: newTags})
                                                }}
                                                className="h-4 w-4 text-primary rounded focus:ring-primary"
                                          />
                                          <div className="ml-5 flex-1">
                                                <div className="flex items-center justify-between">
                                                      <div className="flex items-center">
                                                            <div  className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: tag.color }}/>
                                                            <span className="text-sm font-medium text-gray-900">{tag.name}</span>
                                                      </div>
                                                      <span className="text-xs text-gray-400">{tag.count}人</span>
                                                </div>
                                                {tag.description && (
                                                      <p className="text-xs text-gray-500 mt-1 text-left">{tag.description}</p>
                                                )}
                                          </div>
                                    </label>
                              ))}
                        </div>
                  ) : (
                        <div className="p-4 text-center text-gray-500 text-sm">
                              {tagSearchQuery ? '検索条件に一致するタグが見つかりません' : 'タグがありません'}
                        </div>
                  )}
            </div>
      )
}

export default InflowTagList