import React, { useEffect, useState } from 'react'
import Menu from '../../../components/ui/Menu'
import TagCreateModal from './modal/TagCreateModal'
import TagList from './TagList'
import TagEditModal from './modal/TagEditModal'
import { useCreateTagFolder } from '../hooks/useCreateTagFolder'
import { useParams } from 'react-router-dom'
import { useTagFetch } from '../hooks/useTagFetch'
import { Skeleton } from '@mui/material'
import { useTagEditContext } from '../context/TagEditContext'
import { useTagCommonContext } from '../context/TagCommonContext'

function Tag() {
      const {isPending, mutate} = useTagFetch()
      const {tags} = useTagCommonContext()

      useEffect(()=>{
            console.log(tags);
            
      }, [tags])

      useEffect(()=>{
            mutate()
      }, [])

      // タグデータ
      // const [tags, setTags] = useState([
      //       { id: 1, name: '新規顧客', color: '#059669', count: 234, createdAt: '2024-01-15', description: '初めて購入したお客様' },
      //       { id: 2, name: 'VIP会員', color: '#dc2626', count: 56, createdAt: '2024-01-10', description: '年間10万円以上購入' },
      //       { id: 3, name: '休眠顧客', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '3ヶ月以上購入なし' },
      //       { id: 4, name: 'アクティブユーザー', color: '#2563eb', count: 456, createdAt: '2024-01-05', description: '週1回以上アクセス' },
      //       { id: 5, name: 'キャンペーン参加者', color: '#7c3aed', count: 89, createdAt: '2024-01-03', description: '最新キャンペーンに参加' },
      // ])
      
      // ユーザーデータ（サンプル）
      const [users, setUsers] = useState([
            { id: 1, name: '田中太郎', clientId: 'a8k9m2x7p4q6', tags: [1, 4], joinedDate: '2023-12-01' },
            { id: 2, name: '山田花子', clientId: 'n5b3r9t1w8e7', tags: [2, 4, 5], joinedDate: '2023-11-15' },
            { id: 3, name: '佐藤次郎', clientId: 'f2l6y4c8j1h9', tags: [3], joinedDate: '2023-10-20' },
            { id: 4, name: '鈴木美咲', clientId: 'z7v3s5k2m9a4', tags: [1], joinedDate: '2024-01-05' },
            { id: 5, name: '高橋健一', clientId: 'd1g8q6x3n7b2', tags: [2, 4], joinedDate: '2023-09-10' },
      ])

      const [activeTab, setActiveTab] = useState('tags')
      const [showUserTagModal, setShowUserTagModal] = useState(false)
      const [editingTag, setEditingTag] = useState(null)
      const [selectedUser, setSelectedUser] = useState(null)
      const [searchQuery, setSearchQuery] = useState('')
      const {fetchTagFolder, isFetchingData } = useCreateTagFolder()
      const [showTagCreateModal, setShowTagCreateModal] = useState(false)
      const {colorOptions} = useTagCommonContext()

      const {showTagEditModal} = useTagEditContext()
      const {id} = useParams()

      useEffect(()=>{
            fetchTagFolder({"account_id":id})
      }, [])



return (
      <>
            {/* {isPending && <FetchLoading message={"データを取得しています"} subMessage={"しばらくおまちください..."}/>} */}
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
                  <div className="flex-1 flex flex-col overflow-hidden">
                        {/* ヘッダー */}
                        <div className="bg-white border-b border-gray-200">
                              <div className="px-6 py-4">
                                    <div className="flex items-center justify-between">
                                          <div>
                                                <h1 className="text-2xl font-semibold text-gray-900 text-left">タグ管理</h1>
                                          </div>
                                          {activeTab === 'tags' && (
                                                isPending ? (
                                                      <Skeleton variant="rectangular" width={120} height={40} />
                                                ) : (
                                                      <button
                                                      onClick={(e)=>{
                                                            setShowTagCreateModal(true)
                                                      }}
                                                            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                                                      >
                                                            <i className="fas fa-plus mr-2"></i>
                                                            新規タグ作成
                                                      </button>
                                                )
                                          )}
                                    </div>
                              </div>
                        </div>

                        {/* メインコンテンツ */}
                        <div className="flex-1 overflow-y-auto bg-gray-50">
                              <div className="max-w-7xl mx-auto px-6 py-6">
                                    {/* 検索バー */}
                                    <div className="mb-6">
                                          <div className="relative">
                                                {isPending ? (
                                                      <Skeleton variant="rectangular" width="100%" height={40} />
                                                ) : (
                                                      <>
                                                            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                                            <input
                                                                  type="text"
                                                                  placeholder={activeTab === 'tags' ? "タグを検索..." : "ユーザーを検索..."}
                                                                  value={searchQuery}
                                                                  onChange={(e) => setSearchQuery(e.target.value)}
                                                                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                            />
                                                      </>
                                                )}
                                          </div>
                                    </div>

                                    {/* タグ一覧タブ */}
                                    {activeTab === 'tags' && (
                                          <>
                                                {/* 統計情報（シンプル版） */}
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                                      {isPending ? (
                                                            // スケルトン表示
                                                            <>
                                                                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                                                                        <div className="flex items-center justify-between">
                                                                              <div className="flex-1">
                                                                                    <Skeleton variant="text" width={80} height={16} className="mb-2" />
                                                                                    <Skeleton variant="text" width={40} height={32} />
                                                                              </div>
                                                                              <Skeleton variant="rectangular" width={24} height={24} />
                                                                        </div>
                                                                  </div>
                                                                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                                                                        <div className="flex items-center justify-between">
                                                                              <div className="flex-1">
                                                                                    <Skeleton variant="text" width={120} height={16} className="mb-2" />
                                                                                    <Skeleton variant="text" width={40} height={32} />
                                                                              </div>
                                                                              <Skeleton variant="rectangular" width={24} height={24} />
                                                                        </div>
                                                                  </div>
                                                                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                                                                        <div className="flex items-center justify-between">
                                                                              <div className="flex-1">
                                                                                    <Skeleton variant="text" width={140} height={16} className="mb-2" />
                                                                                    <Skeleton variant="text" width={40} height={32} />
                                                                              </div>
                                                                              <Skeleton variant="rectangular" width={24} height={24} />
                                                                        </div>
                                                                  </div>
                                                            </>
                                                      ) : (
                                                            // 実際の統計情報
                                                            <>
                                                                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                                                                        <div className="flex items-center justify-between">
                                                                              <div>
                                                                                    <p className="text-sm text-gray-600">総タグ数</p>
                                                                                    <p className="text-2xl font-semibold text-gray-900 mt-1">{tags.length}</p>
                                                                              </div>
                                                                              <i className="fas fa-tags text-gray-400 text-xl"></i>
                                                                        </div>
                                                                  </div>
                                                                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                                                                        <div className="flex items-center justify-between">
                                                                              <div>
                                                                                    <p className="text-sm text-gray-600">タグ付きユーザー</p>
                                                                                    <p className="text-2xl font-semibold text-gray-900 mt-1">{users.filter(u => u.tags.length > 0).length}</p>
                                                                              </div>
                                                                              <i className="fas fa-user-tag text-gray-400 text-xl"></i>
                                                                        </div>
                                                                  </div>
                                                                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                                                                        <div className="flex items-center justify-between">
                                                                              <div>
                                                                                    <p className="text-sm text-gray-600">平均タグ数/ユーザー</p>
                                                                                    <p className="text-2xl font-semibold text-gray-900 mt-1">{users.length > 0 ? (users.reduce((sum, u) => sum + u.tags.length, 0) / users.length).toFixed(1) : 0}</p>
                                                                              </div>
                                                                              <i className="fas fa-chart-bar text-gray-400 text-xl"></i>
                                                                        </div>
                                                                  </div>
                                                            </>
                                                      )}
                                                </div>

                                                {/* タグリスト（テーブル形式） */}
                                                {isPending ? (
                                                      // TagListのスケルトン
                                                      <div className="bg-white rounded-lg border border-gray-200">
                                                            <div className="p-6">
                                                                  <Skeleton variant="text" width={150} height={24} className="mb-4" />
                                                                  <div className="space-y-4">
                                                                        {[...Array(5)].map((_, index) => (
                                                                              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                                                                    <div className="flex items-center space-x-3">
                                                                                          <Skeleton variant="rectangular" width={16} height={16} />
                                                                                          <Skeleton variant="text" width={100} height={20} />
                                                                                          <Skeleton variant="text" width={60} height={16} />
                                                                                    </div>
                                                                                    <div className="flex items-center space-x-4">
                                                                                          <Skeleton variant="text" width={80} height={16} />
                                                                                          <Skeleton variant="text" width={60} height={16} />
                                                                                          <div className="flex space-x-2">
                                                                                                <Skeleton variant="rectangular" width={32} height={32} />
                                                                                                <Skeleton variant="rectangular" width={32} height={32} />
                                                                                          </div>
                                                                                    </div>
                                                                              </div>
                                                                        ))}
                                                                  </div>
                                                            </div>
                                                      </div>
                                                ) : (
                                                      <TagList/>
                                                )}
                                          </>
                                    )}
                              </div>
                        </div>
                  </div>

                  {/* タグ作成モーダル */}
                  {showTagCreateModal && <TagCreateModal setShowTagCreateModal={setShowTagCreateModal}/>}
                  
                  {showTagEditModal && (
                        <TagEditModal/>
                  )}


                  {/* タグ編集モーダル */}
                  {showTagEditModal && editingTag && (
                  <div className="fixed inset-0 bg-black bg-opacity-50  flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">タグを編集</h3>
                        
                        <div className="space-y-4">
                        <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                              タグ名 <span className="text-red-500">*</span>
                        </label>
                        <input
                              type="text"
                              value={editingTag.name}
                              onChange={(e) => setEditingTag({ ...editingTag, name: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                        />
                        </div>

                        <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                              カラー
                        </label>
                        <div className="flex gap-2">
                              {colorOptions.map(color => (
                              <button
                              key={color}
                              onClick={() => setEditingTag({ ...editingTag, color })}
                              className={`w-8 h-8 rounded-md border-2 transition-all ${
                                    editingTag.color === color 
                                    ? 'border-gray-900 scale-110' 
                                    : 'border-gray-300 hover:border-gray-400'
                              }`}
                              style={{ backgroundColor: color }}
                              />
                              ))}
                        </div>
                        </div>

                        <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                              説明
                        </label>
                        <textarea
                              value={editingTag.description || ''}
                              onChange={(e) => setEditingTag({ ...editingTag, description: e.target.value })}
                              rows={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                        />
                        </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                        <button
                        onClick={handleEditTag}
                        className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                        >
                        保存
                        </button>
                        <button
                        onClick={() => {
                              setShowEditModal(false)
                              setEditingTag(null)
                        }}
                        className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                        >
                        キャンセル
                        </button>
                        </div>
                  </div>
                  </div>
                  )}

                  {/* ユーザータグ編集モーダル */}
                  {showUserTagModal && selectedUser && (
                  <div className="fixed inset-0 bg-black bg-opacity-50  flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">{selectedUser.name}のタグ編集</h3>
                        <p className="text-sm text-gray-500 mb-4">{selectedUser.clientId}</p>
                        
                        <div className="space-y-2 max-h-96 overflow-y-auto">
                        {tags.map(tag => (
                        <label
                              key={tag.id}
                              className="flex items-center p-3 rounded-md border border-gray-200 hover:bg-gray-50 cursor-pointer"
                        >
                              <input
                              type="checkbox"
                              checked={selectedUser.tags.includes(tag.id)}
                              onChange={(e) => {
                              const newTags = e.target.checked
                                    ? [...selectedUser.tags, tag.id]
                                    : selectedUser.tags.filter(t => t !== tag.id)
                              setSelectedUser({ ...selectedUser, tags: newTags })
                              }}
                              className="h-4 w-4 text-primary rounded focus:ring-primary"
                              />
                              <div className="ml-3 flex-1">
                              <div className="flex items-center">
                              <div 
                                    className="w-3 h-3 rounded-full mr-2"
                                    style={{ backgroundColor: tag.color }}
                              />
                              <span className="text-sm font-medium text-gray-900">{tag.name}</span>
                              </div>
                              {tag.description && (
                              <p className="text-xs text-gray-500 mt-1 text-left">{tag.description}</p>
                              )}
                              </div>
                              <span className="text-sm text-gray-400 ml-2">{tag.count}人</span>
                        </label>
                        ))}
                        </div>

                        <div className="mt-6 flex gap-3">
                        <button
                        onClick={() => {
                              handleUpdateUserTags(selectedUser.id, selectedUser.tags)
                              setShowUserTagModal(false)
                              setSelectedUser(null)
                        }}
                        className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                        >
                        保存
                        </button>
                        <button
                        onClick={() => {
                              setShowUserTagModal(false)
                              setSelectedUser(null)
                        }}
                        className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                        >
                        キャンセル
                        </button>
                        </div>
                  </div>
                  </div>
                  )}
            </div>
      </>
)
}

export default Tag