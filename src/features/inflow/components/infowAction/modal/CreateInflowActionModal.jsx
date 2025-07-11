import React from 'react'
import CreateBasicInformationModal from './CreateBasicInformationModal'
import { useInflowActionContext } from '../../../context/InflowActionContext'
import ChooseTagModal from './ChooseTagModal'

function CreateInflowActionModal() {
      const {newAction,adCodes,folders,setNewAction} = useInflowActionContext()
      return (
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                              <h3 className="text-lg font-medium text-gray-900">新規アクション作成</h3>
                              <button
                                    onClick={() => {
                                          setShowCreateModal(false)
                                          setNewAction({
                                          actionName: '',
                                          actionCode: '',
                                          selectedTags: [],
                                          adCode: '',
                                          folderId: ''
                                          })
                                          setTagSearchQuery('')
                                          setShowAllTags(false)
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                              >
                                    <i className="fas fa-times"></i>
                              </button>
                        </div>
            
                        <div className="space-y-6">
                              {/* 基本情報 */}
                              <CreateBasicInformationModal/>
                              {/* タグ一覧 */}
                              <ChooseTagModal/>


                              {/* 広告コード選択 */}
                              <div className="space-y-4">
                                    <div>
                                          <label className="block text-sm font-medium text-gray-700 mb-2 text-left">広告コード/流入経路 <span className="text-red-500">*</span></label>
                                          <select
                                                value={newAction.adCode}
                                                onChange={(e) => setNewAction({...newAction, adCode: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          >
                                                <option value="">流入経路を選択してください</option>
                                                {adCodes.map(code => (
                                                      <option key={code.id} value={code.id}>
                                                            {code.name} - {code.description}
                                                      </option>
                                                ))}
                                          </select>
                                    </div>
                              </div>

                              {/* ステータス */}
                              <div className="space-y-4">
                                    <div>
                                          <label className="block text-sm font-medium text-gray-700 mb-2 text-left">ステータス<span className="text-red-500">*</span></label>
                                          <select
                                                value={newAction.adCode}
                                                onChange={(e) => setNewAction({...newAction, adCode: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          >
                                                <option value="">ステータスを選択してください</option>
                                                <option value="">アクティブ</option>
                                                <option value="">一時停止</option>
                                                <option value="">完了</option>
                                          </select>
                                    </div>
                              </div>

                              {/* フォルダ選択 */}
                              <div className="space-y-4">
                                    <div>
                                          <label className="block text-sm font-medium text-gray-700 mb-2 text-left">フォルダ選択</label>
                                          <select
                                                value={newAction.folderId}
                                                onChange={(e) => setNewAction({...newAction, folderId: e.target.value})}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          >
                                          <option value="">フォルダを選択してください（任意）</option>
                                          {folders.map(folder => (
                                                <option key={folder.id} value={folder.id}>
                                                      {folder.name}
                                                </option>
                                          ))}
                                          </select>
                                    </div>
                              
                                    {/* 選択中のフォルダ表示 */}
                                    {newAction.folderId && (
                                          <div className="mt-3">
                                                {(() => {
                                                const selectedFolder = folders.find(f => f.id === newAction.folderId)
                                                      return selectedFolder ? (
                                                            <div className="flex items-center p-3 bg-gray-50 rounded-md">
                                                                  <div className="w-4 h-4 rounded-full mr-3"style={{ backgroundColor: selectedFolder.color }}/>
                                                                  <span className="text-sm font-medium text-gray-900">{selectedFolder.name}</span>
                                                            </div>
                                                      ) : null
                                                })()}
                                          </div>
                                    )}
                              </div>

                        </div>
                        
                        <div className="mt-8 flex justify-end space-x-3">
                              <button className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors">キャンセル</button>
                              <button disabled={!newAction.actionName || !newAction.actionCode || !newAction.adCode} className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors">
                                    作成
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default CreateInflowActionModal