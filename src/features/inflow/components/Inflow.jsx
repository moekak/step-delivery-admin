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
import InflowActionSearch from './infowAction/InflowActionSearch'
import InflowActionDelete from './infowAction/modal/InflowActionDelete'
import { Alert, Snackbar } from '@mui/material'
import { useInflowActionSearchContext } from '../context/InflowActionSearchContext'
import InflowActionFolderDelete from './infowAction/modal/InflowActionFolderDelete'

function Inflow() {
      const {openModal, modalMenu, setOpenModal, setModalMenu, successMessage } = useCommonContext()
      const {activeTab} = useInflowActionContext()
      const {fetchInflowAction, isFetching} = useFetchInflowAction()
      const {inflowActionsData, isInflowActionDeleteSuccess,isInflowActionFolderDeleteSuccess, isInflowActionEditSuccess} = useInflowActionContext()
      const {isSearching} = useInflowActionSearchContext()

      useEffect(()=>{
            fetchInflowAction()
      },[])


      return (
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
            
                  <div className="flex-1 flex flex-col overflow-hidden">
                        {/* ヘッダー */}
                        <InflowActionHeader fetchInflowAction={fetchInflowAction} isFetching={isFetching}/>
                        {inflowActionsData.length === 0 ? (
                              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center m-6">
                                    <i className="fas fa-sign-in-alt text-gray-400 text-3xl mb-4"></i>
                                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                                          {isSearching ? '該当の流入アクションが見つかりません' : '流入アクションがまだありません'}
                                    </h3>
                                    <p className="text-gray-500 mb-4">
                                          {isSearching ? '別のキーワードを試してください。' : '最初の流入アクションを作成して、ユーザーを整理しましょう。'}
                                    </p>

                                    {!isSearching && (
                                          <button
                                                onClick={() => {
                                                      setOpenModal(true);
                                                      setModalMenu("createInflowAction");
                                                }}
                                                className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                                          >
                                                <i className="fas fa-plus mr-2"></i>
                                                新規アクション作成
                                          </button>
                                    )}
                              </div>
                        )
                        :(
                              <>

                                    {/* メインコンテンツ */}
                                    <div className="flex-1 overflow-y-auto bg-gray-50">
                                          {(isInflowActionDeleteSuccess || isInflowActionFolderDeleteSuccess || isInflowActionEditSuccess) && (
                                                <Snackbar open={open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
                                                      <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
                                                            {successMessage}
                                                      </Alert>
                                                </Snackbar>
                                          )}
                                          <div className="px-6 py-6 mb-32">
                                                {/* 検索バー */}
                                                {activeTab == 'actions' && (
                                                      <InflowActionSearch/>
                                                )}

                                                {/* アクション一覧タブ */}
                                                {activeTab === 'actions' && <InflowActionMainContent isFetching={isFetching}/>}
                                                {/* 流入分析タブ */}
                                                {activeTab === 'analytics' && <InflowAnalysisMainContent/>}

                                                {activeTab === 'detail' && <InflowActionDetailMainContent/>}
                                          </div>
                                    </div>
                                    
                              </>
                              
                        
                        )}
                        {/* アクション編集モーダル */}
                        {openModal && modalMenu === "inflowActionEdit" && <EditInflowActionModal/>}

                        {/* URL表示モーダル */}
                        {openModal && modalMenu === "inflowURL" && <DisplayURL/>}

                        {/* アクション作成モーダル */}
                        {openModal && modalMenu === "createInflowAction" && <CreateInflowActionModal/>}

                        {/* アクション削除モーダル */}
                        {openModal && modalMenu === "inflowActionDelete" && <InflowActionDelete/>}

                        {/* アクションフォルダ削除モーダル */}
                        {openModal && modalMenu === "inflowActionFolderDelete" && <InflowActionFolderDelete/>}
                        
                  </div>

            
            </div>
      )
}

export default Inflow