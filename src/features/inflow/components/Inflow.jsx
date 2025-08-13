import React, { useEffect, useState } from 'react'
import Menu from '../../../components/ui/Menu'
import InflowActionHeader from './infowAction/InflowActionHeader'
import InflowActionMainContent from './infowAction/inflowActionMainContent'
import { useInflowActionContext } from '../context/InflowActionContext'
import InflowAnalysisMainContent from './inflowAnalysis/inflowAnalysisMainContent'


import InflowActionDetailMainContent from './infowAction/InflowActionDetailMainContent'
import CreateInflowActionModal from './infowAction/modal/CreateInflowActionModal'
import EditInflowActionModal from './infowAction/modal/EditInflowActionModal'
import { useCommonContext } from '../../../context/CommonContext'
import { useFetchInflowAction } from '../hook/useFetchInflowAction'
import DisplayURL from './infowAction/modal/DisplayURL'

function Inflow() {
      const {openModal, modalMenu} = useCommonContext()
      const {selectedAction, searchQuery, setSearchQuery, activeTab} = useInflowActionContext()
      const {fetchInflowAction, isFetching} = useFetchInflowAction()
      const {inflowActionsData} = useInflowActionContext()

      useEffect(()=>{
            fetchInflowAction()
      },[])

      useEffect(()=>{
            console.log(inflowActionsData);
            
      },[inflowActionsData])

      return (
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
            
                  <div className="flex-1 flex flex-col overflow-hidden">
                         {/* ヘッダー */}
                        <InflowActionHeader fetchInflowAction={fetchInflowAction} isFetching={isFetching}/>

                        {/* メインコンテンツ */}
                        <div className="flex-1 overflow-y-auto bg-gray-50">
                              <div className="px-6 py-6">
                                    {/* 検索バー */}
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
                                    {activeTab === 'actions' && <InflowActionMainContent isFetching={isFetching}/>}
                                    {/* 流入分析タブ */}
                                    {activeTab === 'analytics' && <InflowAnalysisMainContent/>}

                                    {activeTab === 'detail' && <InflowActionDetailMainContent/>}
                              </div>
                        </div>
                  </div>

            

                  {/* タグ編集モーダル */}
                  {openModal && modalMenu === "inflowActionEdit" && <EditInflowActionModal/>}

                  {/* URL表示モーダル */}
                  {openModal && modalMenu === "inflowURL" && <DisplayURL/>}

                  {/* アクション作成モーダル */}
                  {openModal && modalMenu === "createInflowAction" && <CreateInflowActionModal/>}
            </div>
      )
}

export default Inflow