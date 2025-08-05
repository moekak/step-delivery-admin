import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTagCommonContext } from '../../features/tag/context/TagCommonContext';
import { useUserContext } from '../../features/user/context/UserContext';

function Menu() {
      const [sidebarOpen, setSidebarOpen] = useState(false);
      const location = useLocation();
      const navigate = useNavigate();
      const {id} = useParams()
      const {setTags, setOriginalTags} = useTagCommonContext()

      const menuItems = [
            // {icon: 'fa-tachometer-alt',label: 'ダッシュボード', link: '/'},
            {icon: 'fa-users', label: '友だち管理',  link: `/user/${id}` },
            {icon: 'fa-tags', label: 'タグ管理', link: `/tag/${id}`  },
            {icon: 'fa-paper-plane', label: '流入アクション', link: '/inflow', upcoming: true },
            {icon: 'fa-route', label: 'ステップ配信', badge: 'NEW', link: '/stepMessage', upcoming: true  },
      ];

      return (
            <aside
                  className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out ${
                        sidebarOpen
                              ? 'translate-x-0'
                              : '-translate-x-full lg:translate-x-0'
                  }`}
            >
                  <div className="flex items-center justify-between h-16 px-6 bg-gray-800">
                        <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                    <i className="fas fa-comment text-white text-sm"></i>
                              </div>
                              <span className="text-xl font-bold">Next Message</span>
                        </div>
                        <button
                              onClick={() => setSidebarOpen(false)}
                              className="lg:hidden text-gray-400 hover:text-white"
                        >
                              <i className="fas fa-times"></i>
                        </button>
                  </div>

                  <nav className="mt-8 px-4 cursor-pointer" >
                        {menuItems.map((item, index) => (
                              <div
                                    key={index}
                                    onClick={!item.upcoming ? ()=>{
                                          navigate(`${item.link}`);
                                          setTags([])
                                          setOriginalTags([])
                                    } : undefined}
                                    className={`flex items-center justify-between px-4 py-3 mb-1 rounded-lg transition-colors duration-200 ${
                                          item.upcoming 
                                                ? 'text-gray-500 bg-gray-800/50 cursor-not-allowed opacity-60' 
                                                : item.link === location.pathname 
                                                      ? 'bg-primary text-white cursor-pointer' 
                                                      : 'text-gray-300 hover:bg-gray-800 hover:text-white cursor-pointer'
                                    }`}
                              >
                                    <div className="flex items-center space-x-3">
                                          <i className={`fas ${item.icon} w-5 ${item.upcoming ? 'opacity-50' : ''}`}></i>
                                          <span className={item.upcoming ? 'opacity-70' : ''}>{item.label}</span>
                                          {item.upcoming && (
                                                <span className="text-xs bg-gray-600 text-gray-300 px-2 py-1 rounded-full ml-2">
                                                      準備中
                                                </span>
                                          )}
                                    </div>
                                    {item.badge && !item.upcoming && (
                                          <span className={`px-2 py-1 text-xs rounded-full ${
                                                item.badge === 'NEW'
                                                      ? 'bg-red-500 text-white'
                                                      : 'bg-gray-700 text-gray-300'
                                          }`}
                                          >
                                                {item.badge}
                                          </span>
                                    )}
                              </div>
                        ))}
                  </nav>
            </aside>
      );
}

export default Menu;
