import React from 'react'
import { useInflowActionContext } from '../../context/InflowActionContext'

function InflowAnalysisMainContent() {
      const {tags,inflowActions } = useInflowActionContext()
      return (
            <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">流入経路別分析</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tags.map(tag => {
                              const tagActions = inflowActions.filter(action => action.tags.includes(tag.id))
                              const totalUsers = tagActions.reduce((sum, action) => sum + action.addedCount, 0)
                              return (
                                    <div key={tag.id} className="p-4 border rounded-lg">
                                    <div className="flex items-center mb-2">
                                    <div 
                                          className="w-4 h-4 rounded-full mr-2"
                                          style={{ backgroundColor: tag.color }}
                                    />
                                    <span className="font-medium">{tag.name}</span>
                                    </div>
                                    <div className="text-2xl font-semibold text-gray-900">{totalUsers}人</div>
                                    <div className="text-sm text-gray-500">{tagActions.length}アクション</div>
                                    </div>
                              )
                              })}
                        </div>
                  </div>
            </div>
      )
}

export default InflowAnalysisMainContent