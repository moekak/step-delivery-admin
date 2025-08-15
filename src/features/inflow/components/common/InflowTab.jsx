import React from 'react'
import { useInflowActionContext } from '../../context/InflowActionContext'

function InflowTab() {

      const {setActiveTab,activeTab} = useInflowActionContext()
      return (
            <div className="px-6 pt-3">
                  <div className="flex space-x-8 border-b border-gray-200">
                        <button onClick={() => setActiveTab('actions')} className={`pb-2 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'actions' || activeTab === "detail" ? 'border-primary text-primary'  : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                              アクション一覧
                        </button>
                              <button onClick={() => setActiveTab('analytics')} className={`pb-2 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'analytics' ? 'border-primary text-primary'  : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                              流入分析
                        </button>
                  </div>
            </div>
      )
}

export default InflowTab