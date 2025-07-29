import React, { useState, useEffect } from 'react'
import { useTagCommonContext } from '../../context/TagCommonContext';
import { useEditTag } from '../../hook/useEditTag';
import ColorPicker from '../../../../components/ui/ColorPicker';
import TagFolderCreate from './TagFolderCreate';
import { Skeleton } from '@mui/material';
import { useSpecificTagFetch } from '../../hook/useSpecificTagFetch';

function TagEditModal() {
      const {colorOptions, tagFolder, sendingTagData, setSendingTagData, errors, tagLength, setTagLength, descriptionLength, setDescriptionLength, setErrors, setShowTagEditModal} = useTagCommonContext()
      const {mutate, isPending} = useSpecificTagFetch("edit")
      const {editTag, isEditing} = useEditTag(setShowTagEditModal)

      const handleSubmit = (e) =>{
            e.preventDefault()
            editTag()
      }
      
        // タグの取得
      useEffect(() => {
            mutate()
      }, [])
      
      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg w-full max-w-xl max-h-[90vh] overflow-hidden shadow-xl">
                        <div className="p-4 border-b flex items-center justify-between bg-gray-50">
                              <h2 className="text-lg font-semibold">タグ編集</h2>
                              <button className="text-gray-400 hover:text-gray-600" disabled={isPending} 
                                    onClick={()=> {
                                          setShowTagEditModal(false)
                                          setErrors([])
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

                        
                        <div className="space-y-4  p-6">
                              {/* タグ名フィールド */}
                              <div>
                                    {isPending ? (
                                          <>
                                                <Skeleton variant="text" width={80} height={20} className="mb-1" />
                                                <Skeleton variant="rectangular" width="100%" height={40} />
                                                <Skeleton variant="text" width={80} height={20} className="mb-1" />
                                          </>
                                    ) : (
                                          <>
                                                <label className="block text-sm font-medium text-gray-700 mb-1 text-left">タグ名 <span className="text-red-500">*</span>
                                                </label>
                                                <input 
                                                      type="text"
                                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                      placeholder="例: 新規顧客"
                                                      value={sendingTagData["tag_name"] }
                                                      onChange={(e)=>{
                                                            setSendingTagData(prev=>({
                                                                  ...prev,
                                                                  tag_name: e.target.value
                                                            }));
                                                            setTagLength(e.target.value.length)
                                                      }}
                                                      disabled={isEditing}
                                                      maxLength={50}
                                                      minLength={1}
                                                />
                                                <p className="text-left text-xs text-gray-500 mt-1"><span>{tagLength}</span>/50文字</p>
                                          </>
                                    )}
                              </div>

                              {/* カラー選択フィールド */}
                              <div>
                                    {isPending ? (
                                          <>
                                                <Skeleton variant="text" width={60} height={20} className="mb-2" />
                                                <div className="flex gap-2">
                                                      {[...Array(7)].map((_, index) => (
                                                            <Skeleton key={index} variant="rectangular" width={32} height={32} />
                                                      ))}
                                                </div>
                                          </>
                                    ) : (
                                          <>
                                                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">カラー</label>
                                                
                                                {/* デフォルトカラー */}
                                                <div className="mb-3">
                                                      <div className="flex gap-2"> 
                                                            {colorOptions.map(color => (
                                                                  <button 
                                                                        key={color} 
                                                                        type="button"
                                                                        className={`w-8 h-8 rounded-md border-2 transition-all ${sendingTagData.tag_color === color ? 'border-gray-900 scale-110': 'border-gray-300 hover:border-gray-400'}`}
                                                                        style={{ backgroundColor: color}}
                                                                        disabled={isEditing}
                                                                        onClick={()=>{
                                                                              setSendingTagData(prev=>({
                                                                                    ...prev,
                                                                                    tag_color: color
                                                                              }));
                                                                        }}
                                                                        value={sendingTagData["tag_color"] ?? ""} 
                                                                  />
                                                            ))}
                                                             {/* カスタムカラー */}
                                                            <ColorPicker/>
                                                      </div>
                                                </div>
                                                {/* 選択中の色の表示 */}
                                                {sendingTagData.color && (
                                                      <div className="mt-2 flex items-center gap-2">
                                                            <span className="text-xs text-gray-500">選択中:</span>
                                                            <div 
                                                                  className="w-4 h-4 rounded border border-gray-300"
                                                                  style={{ backgroundColor: sendingTagData.tag_color }}
                                                            />
                                                            <span className="text-xs text-gray-600">{sendingTagData.color}</span>
                                                      </div>
                                                )}
                                          </>
                                    )}
                              </div>

                              {/* フォルダ選択フィールド */}
                              <div>
                                    {isPending ? (
                                          <>
                                                <Skeleton variant="text" width={70} height={20} className="mb-1" />
                                                <div className="space-y-2">
                                                      <Skeleton variant="rectangular" width="100%" height={40} />
                                                      <Skeleton variant="rectangular" width="100%" height={36} />
                                                </div>
                                          </>
                                    ) : (
                                          <>
                                                <label className="block text-sm font-medium text-gray-700 mb-1 text-left">フォルダ <span className="text-red-500">*</span></label>
                                                <div className="space-y-2">
                                                      <select
                                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                            value={sendingTagData.tag_folder_id || ''}
                                                            onChange={(e) => {
                                                                  setSendingTagData(prev => ({
                                                                        ...prev,
                                                                        tag_folder_id: e.target.value
                                                                  }))
                                                            }}
                                                            disabled={isEditing}
                                                      >
                                                            <option value="">フォルダを選択...</option>
                                                                  {tagFolder.map(folder => (
                                                                        <option key={folder.id} value={folder.id} selected={sendingTagData.tag_folder_id === folder.id}>
                                                                              {folder.tag_folder}
                                                                        </option>
                                                                  ))}
                                                      </select>
                                                      
                                                      <TagFolderCreate isPending={isEditing}/>
                                                </div>
                                          </>
                                    )}
                              </div>

                              {/* 説明フィールド */}
                              <div>
                                    {isPending ? (
                                          <>
                                                <Skeleton variant="text" width={50} height={20} className="mb-1" />
                                                <Skeleton variant="rectangular" width="100%" height={72} />
                                                <Skeleton variant="text" width={80} height={20} className="mb-2" />
                                          </>
                                    ) : (
                                          <>
                                                <label className="block text-sm font-medium text-gray-700 mb-1 text-left"> 説明 <span className="text-red-500">*</span></label>
                                                <textarea
                                                      rows={3}
                                                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                      placeholder="タグの説明を入力..."
                                                      disabled={isEditing}
                                                      onChange={(e)=>{
                                                            setSendingTagData(prev=>({
                                                                  ...prev,
                                                                  description: e.target.value
                                                            }));
                                                            setDescriptionLength(e.target.value.length)
                                                      }}
                                                      maxLength={1000}
                                                      minLength={1}
                                                      value={sendingTagData["description"] ?? ""} 
                                                />
                                                <p className="text-left text-xs text-gray-500 mt-1"><span>{descriptionLength}</span>/1000文字</p>
                                          </>
                                    )}
                              </div>
                        </div>
                        {/* フッター */}
                        <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
                              {isPending ? (
                                    <>
                                          <Skeleton variant="rectangular" width="50%" height={40} />
                                          <Skeleton variant="rectangular" width="50%" height={40} />
                                    </>
                              ) : (
                                    <>
                                          <button 
                                                onClick={(e)=> handleSubmit(e)}
                                                disabled={isEditing}
                                                className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                                          >
                                          <div className="flex items-center justify-center">
                                                {isEditing&&(
                                                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                )}
                                                
                                                {isEditing ? '更新中...' : '編集'}
                                          </div>
                                    </button>
                                    <button className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors" disabled={isEditing} 
                                          onClick={()=> {
                                                setShowTagEditModal(false)
                                                setErrors([]);    
                                                setSendingTagData([]) 
                                          }}>
                                          キャンセル
                                    </button>
                                    </>
                              )}
                        </div>
                  </div>
            </div>
      )
}

export default TagEditModal