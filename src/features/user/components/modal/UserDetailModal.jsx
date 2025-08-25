
import { useCommonContext } from '../../../../context/CommonContext';
import { useUserContext } from '../../context/UserContext';

// ユーザー詳細モーダル
function UserDetailModal({ user }) {
      const {setOpenModal, setModalMenu} = useCommonContext()
      return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg w-full max-w-md shadow-lg overflow-hidden">
                        {/* ヘッダー */}
                        <div className="bg-primary text-white p-4">
                              <div className="flex items-center justify-between mb-3">
                                    <h2 className="text-[25px] font-semibold">{user.line_name}</h2>
                                    <button className="text-white/80 hover:text-white" onClick={()=> {
                                          setOpenModal(false)
                                          setModalMenu("")
                                    }}>
                                          <i className="fas fa-times text-lg"></i>
                                    </button>
                              </div>
                        
                              {/* 日付情報 */}
                                    <div className="gap-6 text-sm">
                                    <div className="flex items-center gap-2 mb-2">
                                          <i className="fas fa-calendar-plus opacity-70"></i>
                                          <div>
                                                <p className="text-small text-blue-100">登録日: {user.created_at_formatted}</p>
                                          </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                          <i className="fas fa-clock opacity-70"></i>
                                          <div>
                                                <p className="text-small text-blue-100">最終アクティブ: {user.chat_user_details?.last_accessed_at_formatted}</p>
                                          </div>
                                    </div>
                              </div>
                        </div>

                        {/* コンテンツ */}
                        <div className="p-4 max-h-[600px] overflow-auto">
                              {/* 顧客コード・広告コード・アクセス回数 */}
                              <div className="mb-4">
                                    <p className="text-sm font-medium mb-2 text-left">基本情報</p>
                                    <div className="space-y-2 bg-gray-50 p-3 rounded border">
                                          <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600">顧客コード:</span>
                                                <span className="text-sm font-mono font-medium">{user.chat_user_details?.client_code || 'なし'}</span>
                                          </div>
                                          <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600">広告コード:</span>
                                                <span className="text-sm font-mono font-medium">{user.chat_user_details?.ad_code || 'なし'}</span>
                                          </div>
                                          <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600">アクセス回数:</span>
                                                <span className="text-sm font-medium">{user.chat_user_details?.access_count || 0}回</span>
                                          </div>
                                    </div>
                              </div>

                              {/* タグ */}
                              <div className="mb-4">
                                    <p className="text-sm font-medium mb-2 text-left">タグ</p>
                                    <div className="flex flex-wrap gap-2">
                                          {user.tag_users.map((tag, idx) => (
                                                <span key={idx} className="inline-flex items-center px-2 py-1 bg-gray-100 rounded text-sm">
                                                      <div 
                                                            className="w-2 h-2 rounded-full mr-1.5"
                                                            style={{ backgroundColor: tag.tag.tag_color }}
                                                      />
                                                      {tag.tag.tag_name}
                                                </span>
                                          ))}
                                    </div>
                              </div>

                              {/* メモ */}
                              <div className="mb-4">
                                    <p className="text-sm font-medium mb-2 text-left">メモ</p>
                                    <textarea 
                                          className="w-full p-2 border border-gray-200 rounded text-sm focus:outline-none" readOnly tabIndex="-1"
                                          rows="3" 
                                          defaultValue={user.chat_user_details?.notes}
                                          
                                    />
                              </div>

                              {/* ボタン */}
                              <button className="w-full py-2 bg-primary text-white rounded hover:bg-primary-600 transition-colors"
                                    onClick={()=>{
                                          setModalMenu("userEdit")
                                    }}
                              >
                                    編集
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default UserDetailModal