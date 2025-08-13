import { useEffect} from 'react'
import Menu from '../../../components/ui/Menu'
import UserRow from './UserRow'
import UserDetailModal from './modal/UserDetailModal'
import { useUserContext } from '../context/UserContext'
import UserEditModal from "./modal/UserEditModal"
import { useUserFetch } from '../hook/useUserFetch'
import { Alert, Skeleton, Snackbar} from '@mui/material'
import SearchFilterUI from './SearchFilterUI'
import { useCommonContext } from '../../../context/CommonContext'
import { useUserSearchContext } from '../context/UserSearchContext'
import ErrorDialog from '../../../components/ui/ErrorDialog'


// メインコンポーネント
function UserManagement() {
      const {successMessage, openModal, modalMenu, isFetchError, setOpenModal,setModalMenu} = useCommonContext()
      const {users,selectedUser} = useUserContext()
      const {clearAllFilters} = useUserSearchContext()
      const {isPending, mutate} = useUserFetch()

      useEffect(()=>{
            clearAllFilters()
            mutate()
      }, [])

      return (
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
                  
                  {/* メインコンテンツ */}
                  <div className="flex-1 flex flex-col overflow-hidden">
                        {isFetchError && !isPending && (
                                    <ErrorDialog  mutate={mutate}/>
                              )}
                        {successMessage !== "" && (
                              <Snackbar open={open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
                                    <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
                                          {successMessage}
                                    </Alert>
                              </Snackbar>
                        )}
                        {/* ヘッダー */}
                        <div className="bg-white border-b border-gray-200">
                              <div className="px-6 py-4">
                                    <div className="flex items-center justify-between">
                                          <div>
                                                <h1 className="text-2xl font-semibold text-gray-900 text-left">ユーザー管理</h1>
                                          </div>
                                           {/* 右側のアクションボタン */}
                                          <div className="flex items-center gap-3">
                                                {/* 顧客コード設定ボタン */}
                                                <button
                                                      onClick={()=> {
                                                            setOpenModal(true)
                                                            setModalMenu("prefix")
                                                      }}
                                                      className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                                                      title="顧客コード設定"
                                                >
                                                      <i className="fas fa-id-card text-sm"></i>
                                                      <span className="hidden sm:inline">顧客コード設定</span>
                                                </button>

                                                {/* LIFF設定ボタン */}
                                                <button
                                                      onClick={()=> {
                                                            setOpenModal(true)
                                                            setModalMenu("liff")
                                                      }}
                                                      className="flex items-center gap-2 px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                                                      title="LIFF ID設定"
                                                >
                                                      <i className="fas fa-mobile-alt text-sm"></i>
                                                      <span className="hidden sm:inline">LIFF設定</span>
                                                </button>
                                                
                                                {/* 更新ボタン */}
                                                <button
                                                      className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                                      title="データを更新"
                                                      onClick={()=> {
                                                            mutate()
                                                            clearAllFilters()
                                                      }}
                                                >
                                                      <i className="fas fa-sync-alt text-sm"></i>
                                                      <span className="hidden sm:inline">更新</span>
                                                </button>
                                          </div>
                                    </div>
                              </div>

                        </div>

                        {/* スクロール可能なコンテンツエリア */}
                        <div className="flex-1 overflow-y-auto">
                              <div className="px-6 py-6">
                                    {/* 検索・フィルター */}
                                    <SearchFilterUI/>

                                    {/* ユーザーテーブル */}
                                    <div className="bg-white rounded-lg border border-gray-200">
                                          <div className="overflow-x-auto">
                                                <table className="min-w-full">
                                                      <thead className="bg-gray-50">
                                                            <tr>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ユーザー</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">広告コード</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">タグ</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">アクセス</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">最終アクセス</th>
                                                                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">登録日</th>
                                                                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">アクション</th>
                                                            </tr>
                                                      </thead>
                                                      <tbody className="bg-white divide-y divide-gray-200">
                                                            {isPending ? (
                                                                  // スケルトンユーザー行 - 実際のレイアウトに合わせて修正
                                                                  [...Array(10)].map((_, index) => (
                                                                        <tr key={index} className="hover:bg-gray-50">
                                                                              {/* ユーザー情報 */}
                                                                              <td className="px-6 py-4 max-w-[200px]">
                                                                                    <div className="flex items-center">
                                                                                          <Skeleton variant="circular" width={32} height={32} className="mr-3" />
                                                                                          <div>
                                                                                                <Skeleton variant="text" width={100} height={16} />
                                                                                          </div>
                                                                                    </div>
                                                                              </td>
                                                                              
                                                                              {/* 広告コード */}
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="text" width={60} height={16} />
                                                                              </td>
                                                                              
                                                                              {/* タグ */}
                                                                              <td className="px-6 py-4 max-w-[500px]">
                                                                                    <div className="flex gap-1 flex-wrap max-w-[300px]">
                                                                                          <Skeleton variant="rectangular" width={70} height={24} style={{ borderRadius: '12px' }} />
                                                                                          <Skeleton variant="rectangular" width={85} height={24} style={{ borderRadius: '12px' }} />
                                                                                          {/* ランダムで3つ目のタグまたは"+〇件"を表示 */}
                                                                                          {Math.random() > 0.5 && (
                                                                                                <Skeleton variant="rectangular" width={45} height={24} style={{ borderRadius: '12px' }} />
                                                                                          )}
                                                                                    </div>
                                                                              </td>
                                                                              
                                                                              {/* アクセス回数 */}
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="text" width={40} height={16} />
                                                                              </td>
                                                                              
                                                                              {/* 最終アクセス */}
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="text" width={90} height={16} />
                                                                              </td>
                                                                              
                                                                              {/* 登録日 */}
                                                                              <td className="px-6 py-4">
                                                                                    <Skeleton variant="text" width={90} height={16} />
                                                                              </td>
                                                                              
                                                                              {/* アクション */}
                                                                              <td className="px-6 py-4">
                                                                                    <div className="flex justify-center">
                                                                                          <Skeleton variant="circular" width={36} height={36} />
                                                                                    </div>
                                                                              </td>
                                                                        </tr>
                                                                  ))
                                                            ) : (
                                                                  // 実際のユーザーデータ
                                                                  users.map(user => (
                                                                        <UserRow key={user.id} user={user}/>
                                                                  ))
                                                            )}
                                                      </tbody>
                                                </table>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </div>

                  {/* ユーザー詳細モーダル */}
                  {openModal && modalMenu === "userDetail" && (
                        <UserDetailModal user={selectedUser} />
                  )}
                  {openModal && modalMenu === "userEdit" && (
                        <UserEditModal />
                  )}
            </div>
      )
}




export default UserManagement