import React from 'react'
import { useInflowActionContext } from '../../context/InflowActionContext'

function InflowUserMainContent() {

      const {allUsers, inflowActions} = useInflowActionContext()
      return (
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <table className="min-w-full">
                        <thead className="bg-gray-50">
                              <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ユーザー</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">流入アクション</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">追加日時</th>
                                    <th className="relative px-6 py-3"><span className="sr-only">アクション</span></th>
                              </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                              {allUsers.map(user => {
                                    const action = inflowActions.find(a => a.id === user.actionId)
                                    return (
                                          <tr key={user.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                      <div className="flex items-center">
                                                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                                                  <span className="text-sm font-medium text-gray-600">{user.name.charAt(0)}</span>
                                                            </div>
                                                            <div className="ml-4">
                                                                  <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                                                  <div className="text-sm text-gray-500">{user.email}</div>
                                                            </div>
                                                      </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                      {action && (
                                                            <div>
                                                                  <div className="text-sm font-medium text-gray-900">{action.actionName}</div>
                                                            </div>
                                                      )}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.addedAt}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                      <button className="text-blue-600 hover:text-blue-800">詳細</button>
                                                </td>
                                          </tr>
                                    )
                              })}
                        </tbody>
                  </table>
            </div>
      )
}

export default InflowUserMainContent