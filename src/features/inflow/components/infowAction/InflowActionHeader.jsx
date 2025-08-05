import React from 'react'
import InflowTab from '../common/InflowTab'
import { useInflowActionContext } from '../../context/InflowActionContext'
import { useCommonContext } from '../../../../context/CommonContext'

function InflowActionHeader() {
      const {setShowCreateModal, activeTab} = useInflowActionContext()
      const {setOpenModal, setModalMenu} = useCommonContext()
      return (
            <div className="bg-white border-b border-gray-200">
                  <div className="px-6 py-4">
                        <div className="flex items-center justify-between">
                              <div>
                                    <h1 className="text-2xl font-semibold text-gray-900 text-left">流入アクション管理</h1>
                              </div>
                              {activeTab === 'actions' && (
                                    <button className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                                    onClick={() => {
                                          setOpenModal(true)
                                          setModalMenu("createInflowAction")

                                    }}>
                                          <i className="fas fa-plus mr-2"></i>
                                          新規アクション作成
                                    </button>
                              )}
                        </div>
                  </div>
                  
                  {/* タブ */}
                  <InflowTab/>
            </div>
      )
}

export default InflowActionHeader