
import { useNavigate } from 'react-router-dom'
import { useFetchInflowAction } from '../../hook/useFetchInflowAction'
import { useEffect, useState } from 'react';
import { Skeleton } from '@mui/material';
import { useInflowActionContext } from '../../context/InflowActionContext';


function InflowActionDetailMainContent() {
      const navigate = useNavigate()

      const {fetchInflowAction, isFetching} = useFetchInflowAction("byDate");
      const [viewCount, setViewCount] = useState(0)
      const {inflowActionDetail, selectedInflowAction} = useInflowActionContext()
      useEffect(()=>{
            fetchInflowAction()
      },[])

      // ダミーのアクションデータ
      const selectedAction = {
            id: 1,
            actionName: '新規ユーザー獲得キャンペーン',
            status: 'active',
            tags: [
                  { id: 1, name: 'キャンペーン', color: '#3B82F6' },
                  { id: 2, name: '重要', color: '#EF4444' }
            ],
            createdDate: '2024-01-15'
      }

      // ダミーの日別統計データ
      useEffect(()=>{
            const totalView = Object.entries(inflowActionDetail).map((data)=>{
                        return data[1][0]["chat_user_details"].reduce((acc, current)=>{
                              acc += current.access_count
                              return acc
                        },0)
                  })
            setViewCount(totalView)
            
      },[inflowActionDetail])

      useEffect(()=>{
            console.log(selectedInflowAction);
            
      },[selectedInflowAction])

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
                                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                                  <div className="flex justify-center">
                                                                        <Skeleton variant="text" width={64} height={16} />
                                                                  </div>
                                                            </td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-center">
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
                                          <button className="text-gray-500 hover:text-gray-700" onClick={() => navigate(-1)}>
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
                                                {Object.entries(inflowActionDetail).map((data) => (
                                                      <tr className="bg-white">
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-left">{data[0]}</td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">{viewCount}回</td>
                                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">{data[1][0]["chat_user_details"]?.length}人</td>
                                                      </tr>
                                                ))}
                                          </tbody>
                                    </table>
                              </div>
                        </>
                  )}
            </div>
      )
}

export default InflowActionDetailMainContent