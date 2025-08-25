import React, { useEffect, useState } from 'react'
import { useInflowActionContext } from '../../context/InflowActionContext'
import InflowActionList from './InflowActionList'
import { Skeleton } from '@mui/material'

function InflowActionMainContent({isFetching}) {
      const {inflowActionsData} = useInflowActionContext()
      const [collapsedFolders, setCollapsedFolders] = useState(new Set());
      const [count, setCount] = useState(0)
      const [userCount, setUserCount] = useState(0)

      useEffect(()=>{
            setCount(() => {
                  return Object.entries(inflowActionsData).reduce((acc, [inflowFolder, data]) => {;
                        // 各データの長さを合計
                        acc += data.reduce((folderAcc, currentData) => {
                              return folderAcc + currentData.inflow_actions.length;  // 各要素のinflow_actionsの長さを加算
                        }, 0);  // 各フォルダの初期値を0に設定
                        return acc;  // 累積結果を返す
                  }, 0);  // 初期値を0に設定
            });
                        
      }, [inflowActionsData])

      useEffect(() => {
            setUserCount(() => {
                  return Object.entries(inflowActionsData).reduce((acc, [, data]) => {
                        // data は配列（例: [folder1, folder2...]）
                        return acc + data.reduce((folderAcc, currentData) => {
                              return folderAcc + currentData.inflow_actions.reduce((inflowAcc, inflowData) => {
                                    return inflowAcc + (inflowData.chat_user_details?.length || 0);
                              }, 0);
                        }, 0);
                  }, 0);
            });
      }, [inflowActionsData]);


      const toggleFolder = (folderName) => {
            const newCollapsed = new Set(collapsedFolders);
            if (newCollapsed.has(folderName)) {
                  newCollapsed.delete(folderName);
            } else {
                  newCollapsed.add(folderName);
            }
            setCollapsedFolders(newCollapsed);
      };



      return (
            <>

                  {isFetching ? (
                        <>
                              {/* Action Table Skeleton */}
                              <div className="space-y-6">
                                    {[...Array(2)].map((_, folderIndex) => (
                                          <div key={folderIndex} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                                                {/* Folder Header Skeleton */}
                                                <div className="bg-blue-50 border-b border-blue-100 px-6 py-4">
                                                      <div className="flex items-center justify-between">
                                                            <div className="flex items-center">
                                                                  <Skeleton variant="circular" width={32} height={32} className="mr-3" />
                                                                  <Skeleton variant="text" width={128} height={24} />
                                                                  <Skeleton 
                                                                        variant="rounded" 
                                                                        width={80} 
                                                                        height={24} 
                                                                        className="ml-3" 
                                                                        sx={{ borderRadius: '9999px' }} 
                                                                  />
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                  <Skeleton variant="circular" width={32} height={32} />
                                                                  <Skeleton variant="circular" width={32} height={32} />
                                                            </div>
                                                      </div>
                                                </div>
                                          
                                                {/* Table Skeleton */}
                                                <div className="overflow-x-auto">
                                                      <table className="min-w-full">
                                                            <thead className="bg-gray-50">
                                                                  <tr>
                                                                        {['アクション名', 'ステータス', 'タグ', 'コード', '追加数', '作成日', ''].map((_, index) => (
                                                                              <th key={index} className="px-6 py-3 text-left">
                                                                                    <Skeleton variant="text" width={index === 6 ? 20 : 64} height={16} />
                                                                              </th>
                                                                        ))}
                                                                  </tr>
                                                            </thead>
                                                            <tbody className="bg-white divide-y divide-gray-200">
                                                                  {[...Array(3)].map((_, rowIndex) => (
                                                                        <tr key={rowIndex}>
                                                                              <td className="px-6 py-4 whitespace-nowrap">
                                                                                    <div className="flex items-center">
                                                                                          <Skeleton variant="circular" width={40} height={40} className="mr-4" />
                                                                                          <Skeleton variant="text" width={128} height={16} />
                                                                                    </div>
                                                                              </td>
                                                                              <td className="px-6 py-4 whitespace-nowrap">
                                                                                    <Skeleton 
                                                                                          variant="rounded" 
                                                                                          width={64} 
                                                                                          height={24} 
                                                                                          sx={{ borderRadius: '9999px' }} 
                                                                                    />
                                                                              </td>
                                                                              <td className="px-6 py-4">
                                                                                    <div className="flex gap-1">
                                                                                          <Skeleton 
                                                                                                variant="rounded" 
                                                                                                width={48} 
                                                                                                height={24} 
                                                                                                sx={{ borderRadius: '9999px' }} 
                                                                                          />
                                                                                          <Skeleton 
                                                                                                variant="rounded" 
                                                                                                width={64} 
                                                                                                height={24} 
                                                                                                sx={{ borderRadius: '9999px' }} 
                                                                                          />
                                                                                    </div>
                                                                              </td>
                                                                              <td className="px-6 py-4 whitespace-nowrap">
                                                                                    <Skeleton variant="text" width={48} height={16} />
                                                                              </td>
                                                                              <td className="px-6 py-4 whitespace-nowrap">
                                                                                    <Skeleton variant="text" width={64} height={16} />
                                                                              </td>
                                                                              <td className="px-6 py-4 whitespace-nowrap">
                                                                                    <Skeleton variant="text" width={80} height={16} />
                                                                              </td>
                                                                              <td className="px-6 py-4 whitespace-nowrap text-right">
                                                                                    <div className="ml-auto w-8">
                                                                                          <Skeleton variant="circular" width={32} height={32} />
                                                                                    </div>
                                                                              </td>
                                                                        </tr>
                                                                  ))}
                                                            </tbody>
                                                      </table>
                                                </div>
                                          </div>
                                    ))}
                              </div>
                        </>
                  ) : (
                        <>
                              {/* アクションテーブル */}
                              <div className="space-y-6">
                                    {Object.entries(inflowActionsData).length > 0 && (
                                          <>
                                                {/* デフォルトURL（なしフォルダ）を最初に表示 */}
                                                {inflowActionsData['なし'] && inflowActionsData['なし'][0]?.["inflow_actions"]?.length > 0 && (
                                                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                                                      <div className="flex items-center justify-between mb-5">
                                                            <div className="flex items-center">
                                                                  <i className="fas fa-home text-green-600 mr-2"></i>
                                                                  <span className="font-semibold text-green-800">デフォルトURL</span>
                                                                  <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">標準</span>
                                                            </div>
                                                      </div>
                                                            <InflowActionList 
                                                                  key="なし"
                                                                  folderName="なし"
                                                                  actionList={inflowActionsData['なし']} 
                                                                  isCollapsed={collapsedFolders.has('なし')}
                                                                  toggleFolder={toggleFolder}
                                                            />
                                                      </div>
                                                )}

                                                {/* 他のフォルダ */}
                                                {Object.entries(inflowActionsData)
                                                      .filter(([folderName]) => folderName !== 'なし')
                                                      .map(([folderName, actionList]) => {
                                                            const isCollapsed = collapsedFolders.has(folderName);
                                                            if(actionList[0] !== undefined && actionList[0]["inflow_actions"]?.length > 0){
                                                                  return (
                                                                        <InflowActionList 
                                                                        key={folderName}
                                                                        folderName={folderName} 
                                                                        actionList={actionList} 
                                                                        isCollapsed={isCollapsed}
                                                                        toggleFolder={toggleFolder}
                                                                  />
                                                                  )
                                                            }
                                                      })
                                                }
                                          </>
                                    )}
                              </div>
                        </>
                  )}
            </>
      )
}

export default InflowActionMainContent