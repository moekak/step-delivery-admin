import React, { useState, useEffect } from 'react';
import { Skeleton } from '@mui/material';
import { useCommonContext } from '../../../../../context/CommonContext';

function InflowActionUserDetailModal({ selectedUser}) {
      const {setOpenModal, setModalMenu, modalMenu, openModal} = useCommonContext()
      
      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
                        {/* ヘッダー部分 */}
                        <div className="p-6 border-b border-gray-200">
                              <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-xl font-bold text-gray-900">新規友達追加ユーザー</h2>
                                    <button 
                                          className="text-gray-500 hover:text-gray-700 text-2xl"
                                          onClick={()=>{
                                                setOpenModal(false)
                                                setModalMenu("")
                                          }}
                                    >
                                          <i className="fas fa-times"></i>
                                    </button>
                              </div>
                              
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                    <span>アクション: <span className="font-medium">{selectedUser[0].inflow_action.action_name}</span></span>
                                    <span>追加ユーザー数: <span className="font-medium text-blue-600">{selectedUser?.length || 0}人</span></span>
                              </div>
                        </div>

                        {/* ユーザーデータテーブル */}
                        <div className="max-h-[60vh] overflow-y-auto">
                              <table className="min-w-full">
                                    <thead className="bg-gray-50 sticky top-0">
                                          <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ユーザー名</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">追加日時</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">顧客コード</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">広告コード</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
                                          </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                          {selectedUser && selectedUser.length > 0 ? (
                                                selectedUser.map((user, index) => (
                                                      <tr key={user.id || index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                            <td className="px-6 py-4 whitespace-nowrap text-left">
                                                                  <div className="flex items-center">
                                                                        <img src={user.chat_user.user_picture} alt="" className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"/>
                                                                        <div className="ml-3">
                                                                              <div className="text-sm font-medium text-gray-900">
                                                                                    {user.chat_user.line_name ||'ユーザー名なし'}
                                                                              </div>
                                                                        </div>
                                                                  </div>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                                                                  {user.chat_user.created_at_formatted}
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                                        user.status === 'active' || user.is_active ? 
                                                                              'bg-green-100 text-green-800' : 
                                                                              'bg-gray-100 text-gray-800'
                                                                  }`}>
                                                                        {user.client_code || "なし"}
                                                                  </span>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                                                                  {user.ad_code || "なし"}
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                                  <button
                                                                        onClick={() => onUserShow && onUserShow(user)}
                                                                        className="inline-flex items-center px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors"
                                                                  >
                                                                        <i className="fas fa-eye mr-1"></i>
                                                                        Show
                                                                  </button>
                                                            </td>
                                                      </tr>
                                                ))
                                          ) : (
                                                <tr>
                                                      <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                                                            <div className="flex flex-col items-center">
                                                                  <i className="fas fa-users text-gray-300 text-4xl mb-2"></i>
                                                                  <p>この日に追加されたユーザーはいません</p>
                                                            </div>
                                                      </td>
                                                </tr>
                                          )}
                                    </tbody>
                              </table>
                        </div>

                        {/* フッター */}
                        <div className="p-4 border-t border-gray-200 bg-gray-50">
                              <div className="flex justify-between items-center">
                                    <div className="text-sm text-gray-600">
                                          合計 {selectedUser?.length || 0} 人のユーザーが追加されました
                                    </div>
                                    <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
                                          onClick={()=>{
                                                setOpenModal(false)
                                                setModalMenu("")
                                          }}
                                    >
                                          閉じる
                                    </button>
                              </div>
                        </div>
                  </div>
            </div>
      );
}

export default InflowActionUserDetailModal;