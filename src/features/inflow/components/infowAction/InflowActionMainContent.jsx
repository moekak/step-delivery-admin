import React from 'react'
import { useInflowActionContext } from '../../context/InflowActionContext'
import InflowActionList from './InflowActionList'

function InflowActionMainContent() {

      const {inflowActions} = useInflowActionContext()
      return (
            <>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white p-6 rounded-lg border border-gray-200">
                              <div className="flex items-center justify-between">
                                    <div>
                                          <p className="text-sm text-gray-600">総アクション数</p>
                                          <p className="text-2xl font-semibold text-gray-900 mt-1">{inflowActions.length}</p>
                                    </div>
                                    <i className="fas fa-bolt text-gray-400 text-xl"></i>
                              </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-gray-200">
                              <div className="flex items-center justify-between">
                                    <div>
                                          <p className="text-sm text-gray-600">総追加ユーザー</p>
                                          <p className="text-2xl font-semibold text-gray-900 mt-1">{inflowActions.reduce((sum, action) => sum + action.addedCount, 0)}</p>
                                    </div>
                                    <i className="fas fa-users text-gray-400 text-xl"></i>
                              </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-gray-200">
                              <div className="flex items-center justify-between">
                                    <div>
                                          <p className="text-sm text-gray-600">アクティブアクション</p>
                                          <p className="text-2xl font-semibold text-gray-900 mt-1">{inflowActions.filter(a => a.status === 'active').length}</p>
                                    </div>
                                    <i className="fas fa-play-circle text-green-400 text-xl"></i>
                              </div>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-gray-200">
                              <div className="flex items-center justify-between">
                                    <div>
                                          <p className="text-sm text-gray-600">平均追加数/アクション</p>
                                          <p className="text-2xl font-semibold text-gray-900 mt-1">{inflowActions.length > 0 ?  Math.round(inflowActions.reduce((sum, action) => sum + action.addedCount, 0) / inflowActions.length) : 0}</p>
                                    </div>
                                    <i className="fas fa-chart-line text-gray-400 text-xl"></i>
                              </div>
                        </div>
                  </div>

                  {/* アクションテーブル */}
                  <InflowActionList/>
            </>
      )
}

export default InflowActionMainContent