import React, { useState } from 'react'
import Menu from '../../../components/ui/Menu'
import InflowActionHeader from './infowAction/InflowActionHeader'
import InflowActionMainContent from './infowAction/inflowActionMainContent'
import { useInflowActionContext } from '../context/InflowActionContext'
import InflowAnalysisMainContent from './inflowAnalysis/inflowAnalysisMainContent'
import InflowUserMainContent from './inflowUser/InflowUserMainContent'
import ChooseTagModal from './infowAction/modal/ChooseTagModal'
import InflowActionDetailMainContent from './infowAction/InflowActionDetailMainContent'
import CreateInflowActionModal from './infowAction/modal/CreateInflowActionModal'
import EditInflowActionModal from './infowAction/modal/EditInflowActionModal'

function Inflow() {
      const {selectedAction, setShowActionTagModal, searchQuery, setSearchQuery, activeTab,  showCreateModal, tags,  showActionTagModal} = useInflowActionContext()

      return (
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
            
                  <div className="flex-1 flex flex-col overflow-hidden">
                         {/* ヘッダー */}
                        <InflowActionHeader/>

                        {/* メインコンテンツ */}
                        <div className="flex-1 overflow-y-auto bg-gray-50">
                              <div className="max-w-7xl mx-auto px-6 py-6">
                                    {/* 検索バー */}
                                    {console.log(activeTab)}
                                    {activeTab !== 'detail' && (
                                          <div className="mb-6">
                                                <div className="relative">
                                                      <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                                      <input
                                                            type="text"
                                                            placeholder={activeTab === 'actions' ? "アクション名またはコードで検索..." : "ユーザーまたはアクションで検索..."}
                                                            value={searchQuery}
                                                            onChange={(e) => setSearchQuery(e.target.value)}
                                                            className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                                      />
                                                </div>
                                          </div>
                                    )}

                                    {/* アクション一覧タブ */}
                                    {activeTab === 'actions' && <InflowActionMainContent/>}
                                    {/* 流入分析タブ */}
                                    {activeTab === 'analytics' && <InflowAnalysisMainContent/>}
                                    {/* 追加ユーザー管理タブ */}
                                    {activeTab === 'users' && <InflowUserMainContent/>}

                                    {activeTab === 'detail' && <InflowActionDetailMainContent/>}
                              </div>
                        </div>
                  </div>

            

                  {/* タグ編集モーダル */}
                  {showActionTagModal && selectedAction && <EditInflowActionModal/>}

                  {/* アクション作成モーダル */}
                  {showCreateModal && <CreateInflowActionModal/>}
            </div>
      )
}

export default Inflow