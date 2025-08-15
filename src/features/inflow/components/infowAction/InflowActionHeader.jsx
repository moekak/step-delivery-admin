import React from 'react'
import InflowTab from '../common/InflowTab'
import { useInflowActionContext } from '../../context/InflowActionContext'
import { useCommonContext } from '../../../../context/CommonContext'

function InflowActionHeader({fetchInflowAction, isFetching}) {
      const { activeTab} = useInflowActionContext()
      const {setOpenModal, setModalMenu} = useCommonContext()
      return (
            <div className="bg-white border-b border-gray-200">
                  <div className="px-6 py-4">
                        <div className="flex items-center justify-between">
                              <div>
                                    <h1 className="text-2xl font-semibold text-gray-900 text-left">流入アクション管理</h1>
                              </div>
                              <div className='flex gap-4'>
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
                                    {/* 右側のアクションボタン */}
                                    {activeTab == "actions" && (
                                          <div className="flex items-center gap-3">
                                                {/* 更新ボタン */}
                                                <button
                                                      className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                                      title="データを更新"
                                                      onClick={() => {
                                                            fetchInflowAction()
                                                      }}
                                                >
                                                      <i className={`fas fa-sync-alt text-sm transition-transform duration-500 ${isFetching ? 'animate-spin' : ''}`}></i>
                                                      <span className="hidden sm:inline">更新</span>
                                                </button>
                                          </div>
                                    )}
                              </div>
                              
                        </div>
                  </div>
                  
                  {/* タブ */}
                  <InflowTab/>
            </div>
      )
}

export default InflowActionHeader