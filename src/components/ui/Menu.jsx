import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTagCommonContext } from '../../features/tag/context/TagCommonContext';
import { useUserContext } from '../../features/user/context/UserContext';
import { useCommonContext } from '../../context/CommonContext';

function Menu() {
      const [sidebarOpen, setSidebarOpen] = useState(false);
      const location = useLocation();
      const navigate = useNavigate();
      const {id} = useParams()
      const {setTags, setOriginalTags} = useTagCommonContext()
      const {token, account} = useCommonContext()

      const menuItems = [
            // {icon: 'fa-tachometer-alt',label: 'ダッシュボード', link: '/'},
            {icon: 'fa-user-cog', label: 'アカウント管理',  link: `/account/${id}`},
            {icon: 'fa-users', label: '友だち管理',  link: `/user/${id}`,disabled : !(account.account_status == "1" || account.account_status == "4") },
            {icon: 'fa-tags', label: 'タグ管理', link: `/tag/${id}`, disabled : !(account.account_status == "1" || account.account_status == "4")  },
            {icon: 'fa-paper-plane', label: '流入アクション管理', link: `/inflow/${id}`, disabled : !(account.account_status == "1" || account.account_status == "4") },
            {icon: 'fa-route', label: 'ステップ配信', badge: 'NEW', link: '/stepMessage', upcoming: true, disabled : !(account.account_status == "1" || account.account_status == "4")  },
      ];

    
      return (
            <aside
                  className={`fixed lg:static inset-y-0 left-0 z-50 bg-gray-900 text-white transform transition-all duration-300 ease-in-out ${
                        sidebarOpen
                              ? 'translate-x-0 w-64'
                              : '-translate-x-full lg:translate-x-0 lg:w-16 w-64'
                  } min-[1600px]:w-64`}
            >
                  <div className={`flex items-center justify-between h-16 px-6 bg-gray-800 lg:px-4 lg:justify-center min-[1600px]:px-6 min-[1600px]:justify-between`}>
                        <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                    <i className="fas fa-comment text-white text-sm"></i>
                              </div>
                              <span className="text-xl font-bold lg:hidden min-[1600px]:block">Next Message</span>
                        </div>
                        <button
                              onClick={() => setSidebarOpen(false)}
                              className="lg:hidden text-gray-400 hover:text-white"
                        >
                              <i className="fas fa-times"></i>
                        </button>
                  </div>

                  <nav className="mt-8 px-4 cursor-pointer lg:px-2 min-[1600px]:px-4">
                        {menuItems.map((item, index) => (
                              <div
                                    key={index}
                                    className="relative group"
                              >
                                    <div
                                          onClick={!item.upcoming && !item.disabled && item.link !== location.pathname ? ()=>{
                                                navigate(`${item.link}?token=${token}`);
                                                setTags([])
                                                setOriginalTags([])
                                          } : undefined}
                                          className={`flex items-center justify-between px-4 py-3 mb-1 rounded-lg transition-colors duration-200 lg:px-3 lg:justify-center min-[1600px]:px-4 min-[1600px]:justify-between ${
                                                item.upcoming || item.disabled
                                                      ? 'text-gray-500 bg-gray-800/50 cursor-not-allowed opacity-60' 
                                                      : item.link === location.pathname 
                                                            ? 'bg-primary text-white cursor-pointer' 
                                                            : 'text-gray-300 hover:bg-gray-800 hover:text-white cursor-pointer'
                                          }`}
                                    >
                                          <div className="flex items-center space-x-3 lg:justify-center min-[1600px]:justify-start">
                                                <i className={`fas ${item.icon} w-5 ${item.upcoming || item.disabled ? 'opacity-50' : ''}`}></i>
                                                <span className={`${item.upcoming || item.disabled ? 'opacity-70' : ''} lg:hidden min-[1600px]:block`}>
                                                      {item.label}
                                                </span>
                                                {item.upcoming && (
                                                      <span className="text-xs bg-gray-600 text-gray-300 px-2 py-1 rounded-full ml-2 lg:hidden min-[1600px]:block">
                                                            準備中
                                                      </span>
                                                )}
                                          </div>
                                          {item.badge && !item.upcoming && (
                                                <span className={`px-2 py-1 text-xs rounded-full lg:hidden min-[1600px]:block ${
                                                      item.badge === 'NEW'
                                                            ? 'bg-red-500 text-white'
                                                            : 'bg-gray-700 text-gray-300'
                                                }`}
                                                >
                                                      {item.badge}
                                                </span>
                                          )}
                                    </div>
                                    
                                    {/* ホバー時のツールチップ（1600px未満でのみ表示） */}
                                    <div className="absolute left-full top-0 ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 whitespace-nowrap hidden lg:block min-[1600px]:hidden">
                                          <span>{item.label}</span>
                                          {item.upcoming && (
                                                <span className="text-xs bg-gray-600 text-gray-300 px-2 py-1 rounded-full ml-2">
                                                      準備中
                                                </span>
                                          )}
                                          {item.badge && !item.upcoming && (
                                                <span className={`px-2 py-1 text-xs rounded-full ml-2 ${
                                                      item.badge === 'NEW'
                                                            ? 'bg-red-500 text-white'
                                                            : 'bg-gray-700 text-gray-300'
                                                }`}>
                                                      {item.badge}
                                                </span>
                                          )}
                                          {/* ツールチップの矢印 */}
                                          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-full">
                                                <div className="w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-800"></div>
                                          </div>
                                    </div>
                              </div>
                        ))}
                  </nav>
            </aside>
      );
}

export default Menu;
