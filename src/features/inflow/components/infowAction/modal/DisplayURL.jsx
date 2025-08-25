import React, { useState } from 'react'
import { useCommonContext } from '../../../../../context/CommonContext'
import { useInflowActionContext } from '../../../context/InflowActionContext'

function DisplayURL() {
      const [isURLCopied, setIsURLCopied] = useState(false)
      const [isAdCodeCopied, setIsAdCodeCopied] = useState(false)
      const {selectedInflowAction, setSelectedInflowAction} = useInflowActionContext()
      const {setOpenModal, setModalMenu} = useCommonContext()

      const handleCopyURL = async () => {
            try {
                  await navigator.clipboard.writeText(selectedInflowAction.url)
                  setIsURLCopied(true)
                  setTimeout(() => setIsURLCopied(false), 2000)
            } catch (err) {
                  console.error('URLのコピーに失敗しました:', err)
            }
      }
      const handleCopyCode = async () => {
            try {
                  await navigator.clipboard.writeText(selectedInflowAction.ad_code)
                  setIsAdCodeCopied(true)
                  setTimeout(() => setIsAdCodeCopied(false), 2000)
            } catch (err) {
                  console.error('URLのコピーに失敗しました:', err)
            }
      }



      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">URL表示</h3>

                        {/* 説明メッセージ */}
                        <div className="mb-4 rounded-md border border-blue-300 bg-blue-50 p-4">
                              <div className="flex">
                                    <div className="flex-shrink-0">
                                          <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                          </svg>
                                    </div>
                                    <div className="ml-3">
                                          <h3 className="text-sm font-medium text-blue-800 text-left">Regtan設定</h3>
                                          <div className="mt-2 text-sm text-blue-700">
                                                <p className="text-left">このURLをrdまたはregに貼り付けてください。</p>
                                          </div>
                                    </div>
                              </div>
                        </div>
                        <div className="space-y-4 mt-4">
                              {/* 広告コードとコピー */}
                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 text-left">広告コード</label>
                                    <div className="relative">
                                          <input 
                                                readOnly
                                                className="w-full px-3 py-2 pr-20 border border-gray-300 rounded-md bg-gray-50 text-sm resize-none"
                                                rows={3}
                                                value={selectedInflowAction.ad_code ?? "なし"}
                                          />
                                          <button 
                                                onClick={handleCopyCode}
                                                className={`absolute top-2 right-2 px-3 py-1 text-xs rounded-md transition-colors ${
                                                isAdCodeCopied 
                                                      ? 'bg-green-100 text-green-700 border border-green-300' 
                                                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                                }`}
                                          >
                                                {isAdCodeCopied ? '✓ コピー済み' : 'コピー'}
                                          </button>
                                    </div>
                              </div>
                        </div>

                        <div className="space-y-4 mt-4">
                              {/* URL表示とコピー */}
                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2 text-left">URL</label>
                                    <div className="relative">
                                          <textarea 
                                                readOnly
                                                className="w-full px-3 py-2 pr-20 border border-gray-300 rounded-md bg-gray-50 text-sm resize-none"
                                                rows={3}
                                                value={selectedInflowAction.url}
                                          />
                                          <button 
                                                onClick={handleCopyURL}
                                                className={`absolute top-2 right-2 px-3 py-1 text-xs rounded-md transition-colors ${
                                                isURLCopied 
                                                      ? 'bg-green-100 text-green-700 border border-green-300' 
                                                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                                }`}
                                          >
                                                {isURLCopied ? '✓ コピー済み' : 'コピー'}
                                          </button>
                                    </div>
                              </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                              <button 
                                    className="w-full px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors" 
                                    onClick={()=> {
                                          setSelectedInflowAction("")
                                          setOpenModal(false)
                                          setModalMenu("")
                                    }}
                                    >
                                    閉じる
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default DisplayURL