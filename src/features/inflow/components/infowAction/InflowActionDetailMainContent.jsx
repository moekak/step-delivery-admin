
import { useNavigate, useParams } from 'react-router-dom'
import { useFetchInflowAction } from '../../hook/useFetchInflowAction'
import { useEffect, useState } from 'react';
import { Skeleton } from '@mui/material';
import { useInflowActionContext } from '../../context/InflowActionContext';
import InflowActionUserDetailModal from './modal/InflowActionUserDetailModal';
import { useCommonContext } from '../../../../context/CommonContext';


function InflowActionDetailMainContent() {
      const {fetchInflowAction, isFetching} = useFetchInflowAction("byDate");
      const {inflowActionDetail, selectedInflowAction, setActiveTab} = useInflowActionContext()
      const {setOpenModal, setModalMenu, modalMenu, openModal} = useCommonContext()
      const [selectedUser, setSelectedUser] = useState()
      useEffect(()=>{
            fetchInflowAction()
      },[])


      return (
            <div className="max-w-7xl mx-auto">
                  {isFetching ? (
                        // Skeleton表示
                        <>
                              {/* ヘッダー部分のSkeleton */}
                              <div className="mb-8">
                                    <div className="flex items-center justify-between mb-4">
                                          <Skeleton variant="text" width={256} height={32} />
                                          <Skeleton variant="rectangular" width={80} height={40} />
                                    </div>
                                    
                                    {/* アクション情報のSkeleton */}
                                    <div className="flex items-center gap-4">
                                          <Skeleton variant="rounded" width={80} height={24} />
                                          <div className="flex gap-2">
                                                <Skeleton variant="rounded" width={64} height={20} />
                                                <Skeleton variant="rounded" width={80} height={20} />
                                          </div>
                                          <Skeleton variant="text" width={128} height={16} />
                                    </div>
                              </div>

                              {/* テーブルのSkeleton */}
                              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                                    <table className="min-w-full">
                                          <thead className="bg-gray-50">
                                                <tr>
                                                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">年月日</th>
                                                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">ページビュー数</th>
                                                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">新規友達追加</th>
                                                </tr>
                                          </thead>
                                          <tbody className="bg-white divide-y divide-gray-200">
                                                {Array.from({ length: 10 }).map((_, index) => (
                                                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                            <td className="px-6 py-4 whitespace-nowrap text-left">
                                                                  <Skeleton variant="text" width={80} height={16} />
                                                            </td>
                                                            <td className="px-6 py-3 whitespace-nowrap text-center">
                                                                  <div className="flex justify-center">
                                                                        <Skeleton variant="text" width={64} height={16} />
                                                                  </div>
                                                            </td>
                                                            <td className="px-6 py-3 whitespace-nowrap text-center">
                                                                  <div className="flex justify-center">
                                                                        <Skeleton variant="text" width={48} height={16} />
                                                                  </div>
                                                            </td>
                                                      </tr>
                                                ))}
                                          </tbody>
                                    </table>
                              </div>
                        </>
                  ) : (
                        // 実際のデータ表示
                        <>
                              {/* ヘッダー部分 */}
                              <div className="mb-8">
                                    <div className="flex items-center justify-between mb-4">
                                          <h1 className="text-2xl font-bold text-gray-900">{selectedInflowAction.action_name}</h1>
                                          <button className="text-gray-500 hover:text-gray-700" onClick={() => setActiveTab("actions")}>
                                                <i className="fas fa-arrow-left mr-2"></i>
                                                戻る
                                          </button>
                                    </div>
                                    
                                    {/* アクション情報 */}
                                    <div className="flex items-center gap-4">
                                          <div className="flex flex-wrap gap-1">
                                                {selectedInflowAction.inflow_action_tags.map((tag)=>{
                                                      return(
                                                            <span key={tag["tag"].id} className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full font-medium">
                                                                  <div className="w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: tag["tag"].tag_color }} />
                                                                  {tag["tag"]["tag_name"]}
                                                            </span>  
                                                      )
                                                })}
                                          </div>
                                          <span className="text-sm text-gray-500">作成日: {selectedInflowAction.created_at_formatted}</span>
                                    </div>
                              </div>

                              {/* 日別データテーブル */}
                              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                                    <table className="min-w-full">
                                          <thead className="bg-gray-50">
                                                <tr>
                                                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">年月日</th>
                                                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">ページビュー数</th>
                                                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">新規友達追加</th>
                                                </tr>
                                          </thead>
                                          <tbody className="bg-white divide-y divide-gray-200">
                                                {Object.entries(inflowActionDetail).map(([date, data], index) => (
                                                      <tr key={index} className="bg-white hover:bg-gray-50">
                                                            <td className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 text-left">{date}</td>
                                                            <td className="px-6 py-3 whitespace-nowrap text-sm text-gray-500 text-center">
                                                                  {data.reduce((acc, current)=>{
                                                                        return acc += current.access_count
                                                                  },0)}
                                                            回</td>
                                                            <td className="px-6 py-3 whitespace-nowrap text-center">
                                                                  <button 
                                                                        className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
                                                                        onClick={() => {
                                                                              setSelectedUser(data)
                                                                              // ここに新規追加ユーザー詳細表示のロジックを追加
                                                                              setModalMenu("inflowActionUserDetail")
                                                                              setOpenModal(true)
                                                                        }}
                                                                        title="新規追加ユーザーの詳細を表示"
                                                                  >
                                                                        {data?.length}人
                                                                  </button>
                                                            </td>
                                                      </tr>
                                                ))}
                                          </tbody>
                                    </table>
                              </div>
                        </>
                  )}
                  {openModal && modalMenu === "inflowActionUserDetail" && <InflowActionUserDetailModal selectedUser={selectedUser}/>}
            </div>
      )
}

export default InflowActionDetailMainContent