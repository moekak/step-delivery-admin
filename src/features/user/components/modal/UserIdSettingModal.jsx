import { Skeleton } from '@mui/material';
import { useEffect, useState } from 'react'
import { useCommonContext } from '../../../../context/CommonContext';
import { useUserCodeSetting } from '../../hook/useUserCodeSetting';
import { useParams } from 'react-router-dom';
import { useUserCodeFetch } from '../../hook/useUserCodeFetch';
import { useUserContext } from '../../context/UserContext';

function UserIdSettingModal() {
      const {errors, setOpenModal, setModalMenu, setErrors} = useCommonContext()
      const [prefixError, setPrefixError] = useState("")
      const {mutate, isPending} = useUserCodeSetting()
      const {isFetching, fetchPrefix} = useUserCodeFetch()
      const {prefix, setPrefix} = useUserContext()
      const {id} = useParams()

      useEffect(()=>{
            fetchPrefix()
      },[])

      const handleInputChange = (e) => {
            const value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
            value === "" ? setPrefixError("2文字のアルファベットを全角で入力してください") : setPrefixError("")
            setPrefix((prev) => ({...prev, "prefix": e.target.value}))
      };

      const handleSubmit = async (e) => {
            e.preventDefault();
            mutate(prefix)
      };

      return (
            <div className="fixed inset-0 z-50 overflow-y-auto">
                  {/* オーバーレイ */}
                  <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"></div>
            
                  {/* モーダルコンテンツ */}
                  <div className="flex min-h-full items-center justify-center p-4 ">
                        <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full transform transition-all">
                        
                              {/* モーダルヘッダー */}
                              <div className="px-6 py-4 border-b border-gray-200">
                                    <div className="flex items-center justify-between">
                                          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">顧客コード設定</h2>
                                          <button
                                                className="text-gray-400 hover:text-gray-600 transition-colors"
                                                disabled={isPending || isFetching}
                                                onClick={()=>{
                                                      setOpenModal(false);
                                                      setModalMenu("");
                                                      setErrors([]);
                                                      setPrefix({account_id: id})
                                                }}
                                          >
                                                <i className="fas fa-times text-lg"></i>
                                          </button>
                                    </div>
                              </div>

                              {/* モーダルボディ */}
                              <div className="px-6 py-6">
                                    {isFetching ? (
                                          <div className="space-y-4">
                                                {/* 説明文のSkeleton */}
                                                <Skeleton variant="text" width="80%" height={20} />
                                          
                                                {/* 顧客コード構成説明のSkeleton */}
                                                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                                      <div className="text-center space-y-3">
                                                            <Skeleton variant="text" width="60%" height={16} className="mx-auto" />
                                                            <Skeleton variant="rectangular" width={200} height={40} className="mx-auto rounded-md" />
                                                            <div className="flex justify-center gap-6">
                                                                  <div className="text-center space-y-2">
                                                                        <Skeleton variant="circular" width={12} height={12} className="mx-auto" />
                                                                        <Skeleton variant="text" width={40} height={12} />
                                                                  </div>
                                                                  <div className="text-center space-y-2">
                                                                        <Skeleton variant="circular" width={12} height={12} className="mx-auto" />
                                                                        <Skeleton variant="text" width={40} height={12} />
                                                                  </div>
                                                                  <div className="text-center space-y-2">
                                                                        <Skeleton variant="circular" width={12} height={12} className="mx-auto" />
                                                                        <Skeleton variant="text" width={40} height={12} />
                                                                  </div>
                                                            </div>
                                                      </div>
                                                </div>
                                          
                                                {/* ラベルのSkeleton */}
                                                <Skeleton variant="text" width="70%" height={16} />
                                                
                                                {/* 入力フィールドのSkeleton */}
                                                <Skeleton variant="rectangular" width="100%" height={48} className="rounded-lg" />
                                          </div>
                                    ) : (
                                          <>
                                                {errors.length > 0 && (
                                                      <div className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 shadow-sm mb-4">
                                                            <ul className="list-disc pl-5 space-y-1">
                                                                  {errors.map((error, index) => (
                                                                        <li key={index} className="text-left">
                                                                              {error}
                                                                        </li>
                                                                  ))}
                                                            </ul>
                                                      </div>
                                                )}
                                          
                                                <div className="mb-4">
                                                      <p className="text-sm text-gray-600 mb-6 text-left">顧客コード生成時に使用する番組別の頭文字（2文字）を設定してください。</p>
                                                                        
                                                      {/* 顧客コード構成の説明 */}
                                                      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                                            <div className="text-center">
                                                                  <p className="text-sm text-gray-700 mb-3">顧客コード構成（全15文字）</p>
                                                                  <div className="inline-flex items-center gap-0 bg-white rounded-md border shadow-sm overflow-hidden font-mono text-lg">
                                                                        <span className="px-3 py-2 bg-blue-500 text-white font-semibold">XX</span>
                                                                        <span className="px-3 py-2 bg-gray-100 text-gray-600 font-semibold">C1</span>
                                                                        <span className="px-3 py-2 bg-gray-200 text-gray-700">00000000000</span>
                                                                  </div>
                                                                  <div className="mt-3 flex justify-center gap-6 text-xs text-gray-600">
                                                                        <div className="text-center">
                                                                              <div className="w-3 h-3 bg-blue-500 rounded mx-auto mb-1"></div>
                                                                              <div>番組別<br/>（設定）</div>
                                                                        </div>
                                                                        <div className="text-center">
                                                                              <div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded mx-auto mb-1"></div>
                                                                              <div>共通<br/>（固定）</div>
                                                                        </div>
                                                                        <div className="text-center">
                                                                              <div className="w-3 h-3 bg-gray-200 border border-gray-300 rounded mx-auto mb-1"></div>
                                                                              <div>ランダム<br/>（自動）</div>
                                                                        </div>
                                                                  </div>
                                                            </div>
                                                      </div>

                                                      <div className="mb-4">
                                                            <label className="block text-sm font-medium text-gray-700 mb-2">番組別頭文字（2文字のアルファベット）</label>
                                                            <div className="relative">
                                                                  <input
                                                                        type="text"
                                                                        value={prefix["prefix"]}
                                                                        onChange={handleInputChange}
                                                                        placeholder="例: AB"
                                                                        className={`w-full px-4 py-3 border rounded-lg text-left text-sm font-mono tracking-widest uppercase transition-colors
                                                                        ${errors.length > 0 ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`}
                                                                        maxLength={2}
                                                                        autoFocus
                                                                        disabled={isPending || isFetching}
                                                                  />
                                                                  
                                                                  {prefixError !== "" && (
                                                                        <p className='text-red-500 text-sm text-left mt-1'>{prefixError}</p>  
                                                                  )}
                                                                  
                                                                  {prefix["prefix"]?.length > 0 && (
                                                                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                                                              <span className="text-sm text-gray-400">
                                                                                    {prefix["prefix"].length}/2
                                                                              </span>
                                                                        </div>
                                                                  )}
                                                            </div>

                                                            {prefix["prefix"]?.length === 2 && (
                                                                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                                                        <p className="text-sm text-blue-800 flex items-center gap-2">
                                                                              <i className="fas fa-info-circle"></i>
                                                                              生成例: 
                                                                              <span className="font-mono font-semibold text-lg ml-1">
                                                                                    <span className="text-blue-600 bg-blue-100 px-1 rounded">{prefix["prefix"]}</span><span className="text-gray-600">C1</span><span className="text-gray-500">05270826531</span>
                                                                              </span>
                                                                        </p>
                                                                  </div>
                                                            )}
                                                      </div>
                                                </div>
                                          </>
                                    )}
                              </div>

                              {/* モーダルフッター */}
                              <div className="p-4 border-t bg-gray-50 flex justify-end gap-3 rounded-b-lg">
                                    <>
                                          <button 
                                                onClick={(e)=> handleSubmit(e)}
                                                disabled={isPending || isFetching}
                                                className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                                          >
                                                <div className="flex items-center justify-center">
                                                      {isPending && (
                                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>  
                                                      )}
                                                      {isPending ? '設定中...' : '設定する'}
                                                </div>
                                          </button>
                                          <button 
                                                className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors" 
                                                disabled={isPending || isFetching}
                                                      onClick={()=>{
                                                            setOpenModal(false);
                                                            setModalMenu("");
                                                            setErrors([]);
                                                            setPrefix({account_id: id})
                                                      }}
                                                >
                                                キャンセル
                                          </button>
                                    </>
                              </div>
                        </div>
                  </div>
            </div>
      )
}

export default UserIdSettingModal