import React, { useState } from 'react'
import { useInflowActionContext } from '../../context/InflowActionContext'

function InflowActionList() {
      const {tags, setSelectedAction, setShowActionTagModal, filteredActions, setShowUserDetailModal, setActiveTab} = useInflowActionContext()
      const [showUrlModal, setShowUrlModal] = useState(false)
      const [selectedUrl, setSelectedUrl] = useState('')
      const [selectedActionName, setSelectedActionName] = useState('')
      const [copySuccess, setCopySuccess] = useState(false)
      const [openMenuId, setOpenMenuId] = useState(null)

      const handleShowUrl = (action) => {
            // URLを生成（実際のURLパターンに合わせて変更してください）
            const baseUrl = window.location.origin
            const actionUrl = `${baseUrl}/line/add-friend?action=${action.uniqueId || action.id}`
            
            setSelectedUrl(actionUrl)
            setSelectedActionName(action.actionName)
            setShowUrlModal(true)
            setCopySuccess(false)
            setOpenMenuId(null)
      }

      const handleCopyUrl = async () => {
            try {
                  await navigator.clipboard.writeText(selectedUrl)
                  setCopySuccess(true)
                  setTimeout(() => setCopySuccess(false), 2000)
            } catch (err) {
                  console.error('コピーに失敗しました:', err)
            }
      }

      const toggleMenu = (actionId) => {
            setOpenMenuId(openMenuId === actionId ? null : actionId)
      }

      // メニュー外クリックで閉じる
      React.useEffect(() => {
            const handleClickOutside = (event) => {
                  if (!event.target.closest('.action-menu')) {
                        setOpenMenuId(null)
                  }
            }

            document.addEventListener('click', handleClickOutside)
            return () => document.removeEventListener('click', handleClickOutside)
      }, [])

      return (
            <>
                  <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <table className="min-w-full">
                              <thead className="bg-gray-50">
                                    <tr>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">アクション名</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ステータス</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">タグ</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">広告コード</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">追加人数</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">作成日</th>
                                          <th className="relative px-6 py-3"><span className="sr-only">アクション</span></th>
                                    </tr>
                              </thead>
                              <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredActions.map(action => (
                                          <tr key={action.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                      <div className="flex items-center">
                                                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                                                  <i className="fas fa-bolt text-blue-600"></i>
                                                            </div>
                                                            <div className="ml-4">
                                                                  <div className="text-sm font-medium text-gray-900">{action.actionName}</div>
                                                            </div>
                                                      </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                            action.status === 'active' ? 'bg-green-100 text-green-800' :
                                                            action.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                                                            'bg-gray-100 text-gray-800'
                                                      }`}>
                                                            {action.status === 'active' ? 'アクティブ' :
                                                            action.status === 'paused' ? '一時停止' : '完了'}
                                                      </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                      <div className="flex flex-wrap gap-1">
                                                            {action.tags.map(tagId => {
                                                                  const tag = tags.find(t => t.id === tagId)
                                                                  return tag ? (
                                                                        <span
                                                                              key={tag.id}
                                                                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                                                              style={{ 
                                                                                    backgroundColor: `${tag.color}20`,
                                                                                    color: tag.color
                                                                              }}
                                                                        >
                                                                              {tag.name}
                                                                        </span>
                                                                  ) : null
                                                            })}
                                                      </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                      <div className="text-sm font-medium text-gray-900">aa001</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                      <div className="text-sm font-medium text-gray-900">{action.addedCount}人</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                      {action.createdDate}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                      <div className="relative action-menu">
                                                            <button 
                                                                  onClick={() => toggleMenu(action.id)}
                                                                  className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
                                                                  title="メニュー"
                                                            >
                                                                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                                                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                                                  </svg>
                                                            </button>

                                                            {openMenuId === action.id && (
                                                                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                                                                        <div className="py-1">
                                                                              <button
                                                                                    onClick={() => handleShowUrl(action)}
                                                                                    className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                                              >
                                                                                    <i className="fas fa-link mr-3 text-purple-600"></i>
                                                                                    URLを表示
                                                                              </button>
                                                                              <button
                                                                                    onClick={() => {
                                                                                          setSelectedAction(action)
                                                                                          setShowActionTagModal(true)
                                                                                          setOpenMenuId(null)
                                                                                    }}
                                                                                    className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                                              >
                                                                                    <i className="fas fa-edit mr-3 text-blue-600"></i>
                                                                                    編集
                                                                              </button>
                                                                              <button
                                                                                    onClick={() => {
                                                                                          setActiveTab('detail')
                                                                                          setSelectedAction(action)
                                                                                          setShowUserDetailModal(true)
                                                                                          setOpenMenuId(null)
                                                                                    }}
                                                                                    className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                                              >
                                                                                    <i className="fas fa-chart-bar mr-3 text-green-600"></i>
                                                                                    詳細
                                                                              </button>
                                                                        </div>
                                                                  </div>
                                                            )}
                                                      </div>
                                                </td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </div>

                  {/* URL表示モーダル */}
                  {showUrlModal && (
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
                              <div className="bg-white rounded-lg max-w-2xl w-full shadow-xl">
                                    {/* モーダルヘッダー */}
                                    <div className="px-6 py-4 border-b border-gray-200">
                                          <div className="flex items-center justify-between">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                      {selectedActionName} - 流入URL
                                                </h3>
                                                <button 
                                                      onClick={() => setShowUrlModal(false)}
                                                      className="text-gray-400 hover:text-gray-600 transition-colors"
                                                >
                                                      <i className="fas fa-times text-xl"></i>
                                                </button>
                                          </div>
                                    </div>

                                    {/* モーダルボディ */}
                                    <div className="px-6 py-6">
                                          <div className="mb-4">
                                                <p className="text-sm text-gray-600 mb-2">
                                                      このURLを使用して、友だち追加ページへの流入を計測できます。
                                                </p>
                                          </div>

                                          <div className="relative">
                                                <div className="bg-gray-50 rounded-lg p-4 pr-12 font-mono text-sm break-all">
                                                      {selectedUrl}
                                                </div>
                                                <button
                                                      onClick={handleCopyUrl}
                                                      className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 transition-colors"
                                                      title="URLをコピー"
                                                >
                                                      {copySuccess ? (
                                                            <i className="fas fa-check text-green-600"></i>
                                                      ) : (
                                                            <i className="fas fa-copy"></i>
                                                      )}
                                                </button>
                                          </div>

                                          {copySuccess && (
                                                <p className="mt-2 text-sm text-green-600">
                                                      URLをクリップボードにコピーしました！
                                                </p>
                                          )}
{/* 
                                          <div className="mt-6 space-y-2">
                                                <h4 className="text-sm font-medium text-gray-900">使用方法：</h4>
                                                <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                                                      <li>このURLを広告やSNSの投稿に設定してください</li>
                                                      <li>URLからの友だち追加が自動的に計測されます</li>
                                                      <li>詳細画面で日別の統計を確認できます</li>
                                                </ul>
                                          </div>

                                          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                                                <div className="flex items-start">
                                                      <i className="fas fa-info-circle text-blue-500 mt-0.5"></i>
                                                      <div className="ml-2">
                                                            <p className="text-sm text-blue-800">
                                                                  QRコードが必要な場合は、このURLをQRコード生成サービスで変換してご利用ください。
                                                            </p>
                                                      </div>
                                                </div>
                                          </div> */}
                                    </div>

                                    {/* モーダルフッター */}
                                    <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                                          <div className="flex justify-end">
                                                <button
                                                      onClick={() => setShowUrlModal(false)}
                                                      className="px-4 py-2 text-sm font-medium text-white bg-gray-600 border border-transparent rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                                                >
                                                      閉じる
                                                </button>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  )}
            </>
      )
}

export default InflowActionList