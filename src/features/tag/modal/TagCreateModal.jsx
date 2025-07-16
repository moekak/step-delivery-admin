import React, { useEffect, useState } from 'react'
import { useTagCreateContext } from '../context/TagCreateContext'
import { useMutation } from '@tanstack/react-query'

function TagCreateModal() {

      const {colorOptions, setTagData, tagData} = useTagCreateContext()  
      const {mutate, isPending, isError, isSuccess, error, data} = useMutation({
            mutationFn: createTag,
            onError: (error)=>{

            },
            onSuccess: (data)=>{

            }
      })

      const createTag = async(tagData) =>{
            const response = await axios("https://twitter-clone.click/api/login", tagData)
            return response.data
      }

      const handleSubmit = async(e) =>{
            e.preventDefault()
            mutate(tagData)
      }
      
      
      useEffect(()=>{
            console.log(tagData);
            
      }, [tagData])

      return (
            <div className="fixed inset-0 bg-black bg-opacity-50  flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">新規タグ作成</h3>
                        
                        <div className="space-y-4">
                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                                          タグ名 <span className="text-red-500">*</span>
                                    </label>
                                    <input 
                                          type="text"
                                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          placeholder="例: 新規顧客"
                                          onChange={(e)=>{
                                                setTagData(prev=>({
                                                      ...prev,
                                                      name: e.target.value
                                                }))
                                          }}
                                    />
                              </div>

                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 text-left">カラー</label>
                                    <div className="flex gap-2"> 
                                          {colorOptions.map(color => (
                                                <button 
                                                      key={color} className={`w-8 h-8 rounded-md border-2 transition-all 'border-gray-900 scale-110 ${tagData["color"] === color ? 'border-gray-900 scale-110': 'border-gray-300 hover:border-gray-400'}`}
                                                      style={{ backgroundColor: color }}
                                                      onClick={(e)=>{
                                                            setTagData(prev=>({
                                                                  ...prev,
                                                                  color: color
                                                            }))
                                                      }}
                                                />
                                          ))}
                                    </div>
                              </div>

                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1 text-left"> 説明</label>
                                    <textarea
                                          rows={3}
                                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          placeholder="タグの説明を入力..."
                                          onChange={(e)=>{
                                                setTagData(prev=>({
                                                      ...prev,
                                                      description: e.target.value
                                                }))
                                          }}
                                    />
                              </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                              <button  className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
                                    作成
                              </button>
                              <button className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                              >
                                    キャンセル
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default TagCreateModal