import React, { useEffect, useState } from 'react'
import Menu from '../../../components/ui/Menu'
import UserRow from './UserRow'
import UserDetailModal from './modal/UserDetailModal'
import { useUserContext } from '../context/UserContext'
import UserEditModal from "./modal/UserEditModal"
import { useUserFetch } from '../hook/useUserFetch'
import { Skeleton } from '@mui/material'

// メインコンポーネント
function UserManagement() {
      const {users, searchQuery, activeTab,selectedTags,sortBy, showFilters,selectedUser, filteredUsers, setActiveTab, action} = useUserContext()
      const {isPending, mutate} = useUserFetch()

      useEffect(()=>{
            mutate()
      }, [])

      return (
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
                  
                  {/* メインコンテンツ */}
                  <div className="flex-1 flex flex-col overflow-hidden">
                        {/* ヘッダー */}
                        <div className="bg-white border-b border-gray-200">
                              <div className="px-6 py-4">
                                    <div className="flex items-center justify-between">
                                          <div>
                                                <h1 className="text-2xl font-semibold text-gray-900 text-left">ユーザー管理</h1>
                                          </div>
                                    </div>
                              </div>

                              {/* タブ */}
                              <div className="px-6 pt-3">
                                    <div className="flex space-x-8 border-b border-gray-200">
                                          {isPending ? (
                                                // タブのスケルトン
                                                <div className="flex space-x-8">
                                                      {[...Array(4)].map((_, index) => (
                                                            <Skeleton key={index} variant="text" width={80} height={32} />
                                                      ))}
                                                </div>
                                          ) : (
                                                <>
                                                      <button onClick={() => setActiveTab('all')} className={`pb-2 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'all' ? 'border-primary text-primary'  : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                                                            全ユーザー 
                                                      </button>
                                                      <button onClick={() => setActiveTab('active')} className={`pb-2 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'active' ? 'border-primary text-primary'  : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                                                            アクティブ 
                                                      </button>
                                                      <button onClick={() => setActiveTab('blocked')} className={`pb-2 px-1 border-b-2 font-medium text-sm transition-colors ${ activeTab === 'blocked'  ? 'border-primary text-primary'  : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                                                            ブロック
                                                      </button>
                                                      <button onClick={() => setActiveTab('vip')} className={`pb-2 px-1 border-b-2 font-medium text-sm transition-colors ${ activeTab === 'vip'  ? 'border-primary text-primary'  : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                                                            VIP
                                                      </button>
                                                </>
                                          )}
                                    </div>
                              </div>
                        </div>

                        {/* スクロール可能なコンテンツエリア */}
                        <div className="flex-1 overflow-y-auto">
                              <div className="px-6 py-6">
                                    {/* 検索・フィルター */}
                                    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
                                          <div className="flex items-center gap-4">
                                                {isPending ? (
                                                      <>
                                                            <div className="flex-1">
                                                                  <Skeleton variant="rectangular" width="100%" height={40} />
                                                            </div>
                                                            <Skeleton variant="rectangular" width={100} height={40} />
                                                            <Skeleton variant="rectangular" width={150} height={40} />
                                                      </>
                                                ) : (
                                                      <>
                                                            <div className="flex-1 relative">
                                                                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                                                  <input
                                                                        type="text"
                                                                        placeholder="名前、ID、LINE IDで検索..."
                                                                        value={searchQuery}
                                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                                  />
                                                            </div>
                                                            <button
                                                                  onClick={() => setShowFilters(!showFilters)}
                                                                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                                                            >
                                                                  <i className="fas fa-filter"></i>
                                                                  フィルター
                                                                  {selectedTags.length > 0 && (
                                                                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{selectedTags.length}</span>
                                                                  )}
                                                            </button>
                                                            <select
                                                                  value={sortBy}
                                                                  onChange={(e) => setSortBy(e.target.value)}
                                                                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            >
                                                                  <option value="lastActive">最終アクセス順</option>
                                                                  <option value="score">スコア順</option>
                                                                  <option value="purchase">購入金額順</option>
                                                                  <option value="messages">メッセージ数順</option>
                                                            </select>
                                                      </>
                                                )}
                                          </div>

                                          {/* フィルターパネル */}
                                          {showFilters && !isPending && (
                                                <div className="mt-4 pt-4 border-t border-gray-200">
                                                      <div className="flex flex-wrap gap-2">
                                                            {['VIP', '優良顧客', '新規顧客', 'リピーター', '休眠顧客', '東京', '大阪'].map(tag => (
                                                                  <button
                                                                        key={tag}
                                                                        onClick={() => {
                                                                              setSelectedTags(prev => 
                                                                                    prev.includes(tag) 
                                                                                          ? prev.filter(t => t !== tag)
                                                                                          : [...prev, tag]
                                                                              )
                                                                        }}
                                                                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                                                                              selectedTags.includes(tag)
                                                                                    ? 'bg-blue-500 text-white'
                                                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                                        }`}
                                                                  >
                                                                        {tag}
                                                                  </button>
                                                            ))}
                                                      </div>
                                                </div>
                                          )}
                                    </div>

                                    {/* ユーザーテーブル */}
                                    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                                          <div className="overflow-x-auto">
                                                <table className="min-w-full">
                                                      <thead className="bg-gray-50">
                                                            <tr>
                                                                  <th className="w-10 px-6 py-3">
                                                                        {isPending ? (
                                                                              <Skeleton variant="rectangular" width={16} height={16} />
                                                                        ) : (
                                                                              <input type="checkbox" className="rounded" />
                                                                        )}
                                                                  </th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ユーザー</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">広告コード</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">タグ</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">アクセス</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">最終アクセス</th>
                                                                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">アクション</th>
                                                            </tr>
                                                      </thead>
                                                      <tbody className="bg-white divide-y divide-gray-200">
                                                            {isPending ? (
                                                                  // スケルトンユーザー行
                                                                  [...Array(10)].map((_, index) => (
                                                                        <tr key={index} className="hover:bg-gray-50">
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="rectangular" width={16} height={16} />
                                                                              </td>
                                                                              <td className="px-6 py-4">
                                                                                    <div className="flex items-center">
                                                                                          <Skeleton variant="circular" width={40} height={40} className="mr-3" />
                                                                                          <div>
                                                                                                <Skeleton variant="text" width={120} height={16} className="mb-1" />
                                                                                                <Skeleton variant="text" width={100} height={14} />
                                                                                          </div>
                                                                                    </div>
                                                                              </td>
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="text" width={80} height={16} />
                                                                              </td>
                                                                              <td className="px-6 py-4">
                                                                                    <div className="flex gap-1">
                                                                                          <Skeleton variant="rectangular" width={60} height={20} style={{ borderRadius: '10px' }} />
                                                                                          <Skeleton variant="rectangular" width={45} height={20} style={{ borderRadius: '10px' }} />
                                                                                    </div>
                                                                              </td>
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="text" width={60} height={16} />
                                                                              </td>
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="text" width={80} height={16} />
                                                                              </td>
                                                                              <td className="px-6 py-4 text-center">
                                                                                    <div className="flex justify-center gap-2">
                                                                                          <Skeleton variant="rectangular" width={24} height={24} />
                                                                                          <Skeleton variant="rectangular" width={24} height={24} />
                                                                                          <Skeleton variant="rectangular" width={24} height={24} />
                                                                                    </div>
                                                                              </td>
                                                                        </tr>
                                                                  ))
                                                            ) : (
                                                                  // 実際のユーザーデータ
                                                                  users.map(user => (
                                                                        <UserRow key={user.id} user={user} onSelect={() => setSelectedUser(user)} />
                                                                  ))
                                                            )}
                                                      </tbody>
                                                </table>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>

                  {/* ユーザー詳細モーダル */}
                  {selectedUser && action === "detail" && (
                        <UserDetailModal user={selectedUser} onClose={() => setSelectedUser(null)} />
                  )}
                  {selectedUser && action === "edit" && (
                        <UserEditModal />
                  )}
            </div>
      )
}




export default UserManagement