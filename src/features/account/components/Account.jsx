import { Alert, Skeleton, Snackbar } from '@mui/material';
import { useEffect, useState } from 'react'
import { useCommonContext } from '../../../context/CommonContext';
import { useUserCodeSetting } from '../hook/useUserCodeSetting';
import { useUserContext } from '../../user/context/UserContext';
import { useParams } from 'react-router-dom';
import Menu from '../../../components/ui/Menu';
import AccountHeader from './AccountHeader';
import { useUserCodeFetch } from '../hook/useUserCodeFetch';
import { useAccountContext } from '../context/useAccount';
import { useLiffFetch } from '../hook/useLiffFetch';
import { useLiffSetting } from '../hook/useLiffSetting';


function Account() {
      const {errors, setErrors, successMessage} = useCommonContext()
      const [prefixError, setPrefixError] = useState("")
      const [liffError, setLiffError] = useState("")
      const {mutate: mutatePrefix, isPending: isPrefixPending} = useUserCodeSetting()
      const {mutateLiff, isCreatingLiff} = useLiffSetting()
      const {isFetching, fetchPrefix} = useUserCodeFetch()
      const {isLiffFetching, fetchLiffFn} = useLiffFetch()
      const {prefix, setPrefix, liff, setLiff} = useAccountContext()
      const {id} = useParams()

      useEffect(()=>{
            fetchPrefix()
            fetchLiffFn()
      },[])

      const handlePrefixInputChange = (e) => {
            const value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
            value === "" ? setPrefixError("2文字のアルファベットを全角で入力してください") : setPrefixError("")
            setPrefix((prev) => ({...prev, "prefix": e.target.value}))
      };

      const handleLiffInputChange = (e) => {
            const value = e.target.value;
            setLiff((prev) => ({...prev, "liff_id": value}));
            
            // LIFF ID形式チェック（例：1234567890-abcdefgh）
            const liffPattern = /^\d{10}-[a-zA-Z0-9]{8}$/;
            if (value && !liffPattern.test(value)) {
                  setLiffError("正しいLIFF ID形式を入力してください（例：1234567890-abcdefgh）");
            } else {
                  setLiffError("");
            }
      };

      const handlePrefixSubmit = async (e) => {
            e.preventDefault();
            const finalData = {
                  ...prefix,
                  account_id: id,
            };
            mutatePrefix(finalData)
      };

      const handleLiffSubmit = (e) => {
            e.preventDefault()
            const finalData = {
                  ...liff,
                  account_id: id,
            };
            
            console.log("LIFF設定:", finalData);
            mutateLiff(finalData)
            // ここでLIFF設定のAPIを呼び出す
      };

      return (
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
                  
                  <div className="flex-1 flex flex-col overflow-hidden">
                        {/* ヘッダー */}
                        <AccountHeader />

                        {/* コンテンツ領域 */}
                        <div className="flex-1 overflow-auto">
                              {successMessage !== "" && (
                                    <Snackbar open={open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
                                          <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
                                                {successMessage}
                                          </Alert>
                                    </Snackbar>
                              )}
                              <div className="min-h-screen bg-gray-50 py-8">
                                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                          {/* エラー表示（全体共通） */}
                                          {errors.length > 0 && (
                                                <div className="mb-6 rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-800 shadow-sm">
                                                      <ul className="list-disc pl-5 space-y-1">
                                                            {errors.map((error, index) => (
                                                                  <li key={index} className="text-left">
                                                                        {error}
                                                                  </li>
                                                            ))}
                                                      </ul>
                                                </div>
                                          )}

                                          {/* 設定カード */}
                                          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                                {/* 顧客コード設定カード */}
                                                <div className="bg-white rounded-lg shadow-md border border-gray-200">
                                                      <div className="px-6 py-4 border-b border-gray-200">
                                                            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                                                  <i className="fas fa-id-card text-blue-600"></i>
                                                                  顧客コード設定
                                                            </h2>
                                                      </div>

                                                      <div className="p-6">
                                                            {isFetching || isLiffFetching ? (
                                                                  <div className="space-y-4">
                                                                        <Skeleton variant="text" width="80%" height={20} />
                                                                        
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
                                                                        
                                                                        <Skeleton variant="text" width="70%" height={16} />
                                                                        <Skeleton variant="rectangular" width="100%" height={48} className="rounded-lg" />
                                                                  </div>
                                                            ) : (
                                                                  <div>
                                                                        <p className="text-sm text-gray-600 mb-6">顧客コード生成時に使用する番組別の頭文字（2文字）を設定してください。</p>
                                                                        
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

                                                                        <div className="mb-6">
                                                                              <label className="block text-sm font-medium text-gray-700 mb-2">番組別頭文字（2文字のアルファベット）</label>
                                                                              <div className="relative">
                                                                                    <input
                                                                                          type="text"
                                                                                          value={prefix["prefix"] || ""}
                                                                                          onChange={handlePrefixInputChange}
                                                                                          placeholder="例: AB"
                                                                                          className={`w-full px-4 py-3 border rounded-lg text-left text-sm font-mono tracking-widest uppercase transition-colors
                                                                                          ${prefixError ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`}
                                                                                          maxLength={2}
                                                                                          disabled={isPrefixPending || isFetching || isLiffFetching || isCreatingLiff}
                                                                                    />
                                                                                    
                                                                                    {prefixError && (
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

                                                                        <div className="flex justify-end">
                                                                              <button 
                                                                                    onClick={(e)=> handlePrefixSubmit(e)}
                                                                                    disabled={isPrefixPending || isFetching || isCreatingLiff|| isLiffFetching || !prefix["prefix"] || prefix["prefix"].length !== 2}
                                                                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                                                                              >
                                                                                    {isPrefixPending && (
                                                                                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>  
                                                                                    )}
                                                                                    {isPrefixPending ? '設定中...' : '設定を保存'}
                                                                              </button>
                                                                        </div>
                                                                  </div>
                                                            )}
                                                      </div>
                                                </div>

                                                {/* LIFF ID設定カード */}
                                                <div className="bg-white rounded-lg shadow-md border border-gray-200">
                                                      <div className="px-6 py-4 border-b border-gray-200">
                                                            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                                                  <i className="fas fa-mobile-alt text-green-600"></i>
                                                                  LIFF ID設定
                                                            </h2>
                                                      </div>

                                                      <div className="p-6">
                                                            {isFetching || isLiffFetching ? (
                                                                  <div className="space-y-4">
                                                                        <Skeleton variant="text" width="80%" height={20} />
                                                                        
                                                                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                                                              <div className="text-center space-y-3">
                                                                                    <Skeleton variant="text" width="60%" height={16} className="mx-auto" />
                                                                                    <div className="inline-flex items-center gap-1 bg-white rounded-md border shadow-sm overflow-hidden">
                                                                                          <Skeleton variant="rectangular" width={120} height={40} className="rounded-l-md" />
                                                                                          <Skeleton variant="text" width={8} height={40} />
                                                                                          <Skeleton variant="rectangular" width={100} height={40} className="rounded-r-md" />
                                                                                    </div>
                                                                                    <div className="flex justify-center gap-6">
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
                                                                        
                                                                        <Skeleton variant="text" width="70%" height={16} />
                                                                        <Skeleton variant="rectangular" width="100%" height={48} className="rounded-lg" />
                                                                        
                                                                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                                                              <Skeleton variant="text" width="50%" height={16} />
                                                                              <div className="space-y-1 mt-2">
                                                                                    <Skeleton variant="text" width="90%" height={14} />
                                                                                    <Skeleton variant="text" width="85%" height={14} />
                                                                                    <Skeleton variant="text" width="80%" height={14} />
                                                                                    <Skeleton variant="text" width="88%" height={14} />
                                                                                    <Skeleton variant="text" width="75%" height={14} />
                                                                              </div>
                                                                        </div>
                                                                        
                                                                        <div className="flex justify-end">
                                                                              <Skeleton variant="rectangular" width={120} height={40} className="rounded-lg" />
                                                                        </div>
                                                                  </div>
                                                            ) : (
                                                                  <form>
                                                                        <p className="text-sm text-gray-600 mb-6">LINE Front-end Framework (LIFF) のアプリケーションIDを設定してください。</p>
                                                                        
                                                                        {/* LIFF ID構成の説明 */}
                                                                        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                                                              <div className="text-center">
                                                                                    <p className="text-sm text-gray-700 mb-3">LIFF ID形式</p>
                                                                                    <div className="inline-flex items-center gap-1 bg-white rounded-md border shadow-sm overflow-hidden font-mono text-base">
                                                                                          <span className="px-3 py-2 bg-green-500 text-white font-semibold">1234567890</span>
                                                                                          <span className="px-2 py-2 text-gray-400">-</span>
                                                                                          <span className="px-3 py-2 bg-green-400 text-white font-semibold">abcdefgh</span>
                                                                                    </div>
                                                                                    <div className="mt-3 flex justify-center gap-6 text-xs text-gray-600">
                                                                                          <div className="text-center">
                                                                                                <div className="w-3 h-3 bg-green-500 rounded mx-auto mb-1"></div>
                                                                                                <div>プロバイダーID<br/>（10桁）</div>
                                                                                          </div>
                                                                                          <div className="text-center">
                                                                                                <div className="w-3 h-3 bg-green-400 rounded mx-auto mb-1"></div>
                                                                                                <div>アプリID<br/>（8桁）</div>
                                                                                          </div>
                                                                                    </div>
                                                                              </div>
                                                                        </div>

                                                                        <div className="mb-6">
                                                                              <label className="block text-sm font-medium text-gray-700 mb-2">LIFF ID</label>
                                                                              <div className="relative">
                                                                                    <input
                                                                                          type="text"
                                                                                          value={liff["liff_id"] || ""}
                                                                                          onChange={handleLiffInputChange}
                                                                                          placeholder="例: 1234567890-abcdefgh"
                                                                                          className={`w-full px-4 py-3 border rounded-lg text-left text-sm font-mono tracking-wide transition-colors
                                                                                          ${liffError ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'} focus:outline-none focus:ring-2`}
                                                                                          maxLength={19}
                                                                                          disabled={isCreatingLiff || isPrefixPending}
                                                                                    />
                                                                                    
                                                                                    {liffError && (
                                                                                          <p className='text-red-500 text-sm text-left mt-1'>{liffError}</p>  
                                                                                    )}
                                                                                    
                                                                                    {liff["liff_id"]?.length > 0 && (
                                                                                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                                                                                <span className="text-sm text-gray-400">
                                                                                                      {liff["liff_id"].length}/19
                                                                                                </span>
                                                                                          </div>
                                                                                    )}
                                                                              </div>

                                                                              {liff["liff_id"]?.length >= 19 && liff["liff_id"].includes('-') && !liffError && (
                                                                                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                                                                                          <p className="text-sm text-green-800 flex items-center gap-2">
                                                                                                <i className="fas fa-check-circle"></i>
                                                                                                正しい形式のLIFF IDです
                                                                                          </p>
                                                                                    </div>
                                                                              )}

                                                                              {/* LIFF IDの説明 */}
                                                                              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                                                                    <div className="text-sm text-blue-800">
                                                                                          <p className="font-medium mb-2">LIFF IDの取得方法：</p>
                                                                                          <ol className="list-decimal list-inside space-y-1 text-left">
                                                                                                <li>LINE Developers コンソールにログイン</li>
                                                                                                <li>該当するプロバイダーを選択</li>
                                                                                                <li>LINEログインチャネルを選択</li>
                                                                                                <li>「LIFF」タブからアプリを作成または選択</li>
                                                                                                <li>LIFF IDをコピーして貼り付け</li>
                                                                                          </ol>
                                                                                    </div>
                                                                              </div>
                                                                        </div>

                                                                        <div className="flex justify-end">
                                                                              <button 
                                                                                    type="submit"
                                                                                    onClick={(e)=>handleLiffSubmit(e)}
                                                                                    disabled={!liff["liff_id"] || liffError || isCreatingLiff || isPrefixPending}
                                                                                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                                                                              >
                                                                                    {isCreatingLiff && (
                                                                                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>  
                                                                                    )}
                                                                                    {isCreatingLiff ? '設定中...' : '設定を保存'}
                                                                              </button>
                                                                        </div>
                                                                  </form>
                                                            )}
                                                      </div>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>
            </div>

      )
}

export default Account