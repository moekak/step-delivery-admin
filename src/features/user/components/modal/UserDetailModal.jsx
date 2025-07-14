import React, { useState } from 'react'

// ユーザー詳細モーダル
function UserDetailModal({ user, onClose }) {
      const userData = user || {
            name: '田中太郎',
            userId: 'U0001',
            lineId: '@tanaka_taro',
            email: 'tanaka@example.com',
            registeredDate: '2024-01-15',
            lastActive: '2024-03-14 10:15',
            tags: [
                  { name: 'VIP', backgroundColor: '#7c3aed' },
                  { name: '優良顧客', backgroundColor: '#2563eb' },
                  { name: '東京', backgroundColor: '#06b6d4' }
            ],
            notes: 'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト'
      }

      console.log(userData);
      

      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg w-full max-w-md shadow-lg overflow-hidden">
                        {/* ヘッダー */}
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4">
                              <div className="flex items-center justify-between mb-3">
                                    <h2 className="text-xl font-semibold">{userData.name}</h2>
                                    <button onClick={onClose} className="text-white/80 hover:text-white">
                                          <i className="fas fa-times text-lg"></i>
                                    </button>
                              </div>
                        
                              {/* 日付情報 */}
                              <div className="flex items-center gap-6 text-sm">
                                    <div className="flex items-center gap-2">
                                          <i className="fas fa-calendar-plus opacity-70"></i>
                                          <div>
                                                <p className="text-xs text-blue-100">登録日: {userData.registeredDate}</p>
                                          </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                          <i className="fas fa-clock opacity-70"></i>
                                          <div>
                                                <p className="text-xs text-blue-100">最終アクティブ: {userData.lastActive}</p>
                                          </div>
                                    </div>
                              </div>
                        </div>

                        {/* コンテンツ */}
                        <div className="p-4">
                              {/* 基本情報
                              <div className="text-sm text-gray-600 mb-4">
                                    <div className="flex items-center gap-2 mb-1">
                                          <i className="fab fa-line text-gray-400"></i>
                                          <span>{userData.lineId}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                          <i className="fas fa-envelope text-gray-400"></i>
                                          <span>{userData.email}</span>
                                    </div>
                              </div> */}

                              {/* タグ */}
                              <div className="mb-4">
                                    <p className="text-sm font-medium mb-2 text-left">タグ</p>
                                    <div className="flex flex-wrap gap-2">
                                          {userData.tags.map((tag, idx) => (
                                                <span key={idx} className="inline-flex items-center px-2 py-1 bg-gray-100 rounded text-sm">
                                                      <div 
                                                            className="w-2 h-2 rounded-full mr-1.5"
                                                            style={{ backgroundColor: tag.backgroundColor }}
                                                      />
                                                      {tag.name}
                                                </span>
                                          ))}
                                    </div>
                              </div>

                              {/* メモ */}
                              <div className="mb-4">
                                    <p className="text-sm font-medium mb-2 text-left">メモ</p>
                                    <textarea 
                                          className="w-full p-2 border border-gray-200 rounded text-sm focus:border-blue-400 focus:outline-none"
                                          rows="3" 
                                          defaultValue={userData.notes}
                                    />
                              </div>

                              {/* ボタン */}
                              <button className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                                    {/* <i className="fas fa-comment mr-2"></i> */}
                                    編集
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default UserDetailModal