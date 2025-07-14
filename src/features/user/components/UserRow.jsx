import { UserContext, useUserContext } from "../context/UserContext"

// ユーザー行コンポーネント
function UserRow({ user, onSelect }) {
            const getStatusBadge = (status) => {
            const badges = {
                  active: { bg: 'bg-green-100', text: 'text-green-800', label: 'アクティブ' },
                  inactive: { bg: 'bg-gray-100', text: 'text-gray-800', label: '休眠' },
                  blocked: { bg: 'bg-red-100', text: 'text-red-800', label: 'ブロック' }
            }
            return badges[status]
      }

      const getFrequencyBadge = (frequency) => {
            const badges = {
                  high: { icon: '🔥', label: '高頻度' },
                  medium: { icon: '⚡', label: '中頻度' },
                  low: { icon: '💤', label: '低頻度' },
                  none: { icon: '❌', label: 'なし' }
            }
            return badges[frequency]
      }

      const statusBadge = getStatusBadge(user.status)
      const frequencyBadge = getFrequencyBadge(user.accessFrequency)
      const {setOpenMenu, openMenu, menuId, setMenuId, setAction, setSelectedUser} = useUserContext()

      return (
            <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                        <input type="checkbox" className="rounded" />
                  </td>
                  <td className="px-6 py-4">
                        <div className="flex items-center">
                              <img 
                                    src={`https://i.pravatar.cc/40`}
                                    alt={user.name}
                                    className="w-8 h-8 rounded-full mr-3"
                              />
                              <div className="text-sm">
                                    <p className="font-medium text-gray-900">{user.name}</p>
                              </div>
                        </div>
                  </td>
                  <td className="px-6 py-4">
                        <span className="text-sm font-medium text-gray-900">aa002</span>
                  </td>
                  <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusBadge.bg} ${statusBadge.text}`}>
                        {statusBadge.label}
                        </span>
                  </td>
                  <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                              {user.tags.slice(0, 3).map((tag, idx) => (
                                    <div className="flex items-center inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full" key={idx}>
                                          <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: "red" }}/>
                                          <span className="text-xs font-medium text-gray-900">{tag}</span>
                                    </div>
                              ))}
                        </div>
                  </td>
                  <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                              <span>{frequencyBadge.icon}</span>
                              <span className="text-sm text-gray-600">{frequencyBadge.label}</span>
                        </div>
                  </td>
                  <td className="px-6 py-4">
                        <p className="text-sm font-medium text-gray-700">2025年5月12日</p>
                  </td>
                  <td className="px-6 py-4">
                        <div className="relative action-menu">
                              <button  className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors" title="メニュー" 
                                    onClick={() => {
                                          setOpenMenu(true);
                                          setMenuId(user.id);
                                    }}>
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                    </svg>
                              </button>

                              {openMenu && menuId === user.id &&(
                                    <div className="absolute  right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                                          <div className="py-1">
                                                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                onClick={()=>{
                                                            setAction("edit");
                                                            setSelectedUser(user)
                                                      }}
                                                >
                                                      <i className="fas fa-edit mr-3 text-blue-600"></i>
                                                      編集
                                                </button>
                                                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left" 
                                                      onClick={()=>{
                                                            setAction("detail");
                                                            setSelectedUser(user)
                                                      }}>
                                                      <i className="fas fa-chart-bar mr-3 text-green-600"></i>
                                                      詳細
                                                </button>
                                          </div>
                                    </div>
                              )}
                        </div>
                  </td>
            </tr>
      )
}


export default UserRow