import React, { useState } from 'react'

function UserList() {
      const [searchQuery, setSearchQuery] = useState('')
      const [tags, setTags] = useState([
            { id: 1, name: '新規顧客', color: '#059669', count: 234, createdAt: '2024-01-15', description: '初めて購入したお客様' },
            { id: 2, name: 'VIP会員', color: '#dc2626', count: 56, createdAt: '2024-01-10', description: '年間10万円以上購入' },
            { id: 3, name: '休眠顧客', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '3ヶ月以上購入なし' },
            { id: 4, name: 'アクティブユーザー', color: '#2563eb', count: 456, createdAt: '2024-01-05', description: '週1回以上アクセス' },
            { id: 5, name: 'キャンペーン参加者', color: '#7c3aed', count: 89, createdAt: '2024-01-03', description: '最新キャンペーンに参加' },
      ])
                              
      const [users, setUsers] = useState([
            { id: 1, name: '田中太郎', email: 'tanaka@example.com', tags: [1, 4], joinedDate: '2023-12-01' },
            { id: 2, name: '山田花子', email: 'yamada@example.com', tags: [2, 4, 5], joinedDate: '2023-11-15' },
            { id: 3, name: '佐藤次郎', email: 'sato@example.com', tags: [3], joinedDate: '2023-10-20' },
            { id: 4, name: '鈴木美咲', email: 'suzuki@example.com', tags: [1], joinedDate: '2024-01-05' },
            { id: 5, name: '高橋健一', email: 'takahashi@example.com', tags: [2, 4], joinedDate: '2023-09-10' },
      ])

      const filteredUsers = users.filter(user =>
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase())
      )
      return (
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <table className="min-w-full">
                        <thead className="bg-gray-50">
                                    <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          ユーザー
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          メールアドレス
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          タグ
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                          登録日
                                    </th>
                                    <th className="relative px-6 py-3">
                                          <span className="sr-only">アクション</span>
                                    </th>
                              </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                              {filteredUsers.map(user => (
                                    <tr key={user.id} className="hover:bg-gray-50">
                                          <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                      <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                            <span className="text-sm font-medium text-gray-600">
                                                                  {user.name.charAt(0)}
                                                            </span>
                                                      </div>
                                                      <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                                            <div className="text-sm text-gray-500">ID: {user.id}</div>
                                                      </div>
                                                </div>
                                          </td>
                                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                          <td className="px-6 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                      {user.tags.map(tagId => {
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
                                                      {user.tags.length === 0 && (
                                                            <span className="text-sm text-gray-400">-</span>
                                                      )}
                                                </div>
                                          </td>
                                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                          {user.joinedDate}
                                          </td>
                                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                          <button
                                          onClick={() => {
                                                setSelectedUser(user)
                                                setShowUserTagModal(true)
                                          }}
                                          className="text-primary hover:text-primary-700"
                                          >
                                          タグ編集
                                          </button>
                                          </td>
                                    </tr>
                              ))}
                        </tbody>
                  </table>
            </div>
      )
}

export default UserList