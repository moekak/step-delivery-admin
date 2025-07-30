import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTagCommonContext } from '../../features/tag/context/TagCommonContext';
import { useUserContext } from '../../features/user/context/UserContext';

function Menu() {
      const [sidebarOpen, setSidebarOpen] = useState(false);
      const location = useLocation();
      const navigate = useNavigate();
      const {id} = useParams()
      const [selectedMenu, setSelectedMenu] = useState("")
      const {setTags} = useTagCommonContext()
      const {users} = useUserContext()

      const menuItems = [
            {icon: 'fa-tachometer-alt',label: 'ダッシュボード', link: '/'},
            {icon: 'fa-users', label: '友だち管理',  link: '/user' },
            {icon: 'fa-paper-plane', label: '流入アクション', link: '/inflow' },
            {icon: 'fa-route', label: 'ステップ配信', badge: 'NEW', link: '/stepMessage'  },
            {icon: 'fa-tags', label: 'タグ管理', link: '/tag'  },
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
                              <a
                                    key={index}
                                    onClick={()=>{
                                          navigate(`${item.link}/${id}`);
                                          setSelectedMenu(item.name)
                                          setTags([])
                                    }}

                                    className={`flex items-center justify-between px-4 py-3 mb-1 rounded-lg transition-colors duration-200 ${
                                          item.link === location.pathname ? 'bg-primary text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                    }`}
                              >
                                    <div className="flex items-center space-x-3">
                                          <i className={`fas ${item.icon} w-5`}></i>
                                          <span>{item.label}</span>
                                    </div>
                                    {item.badge && (
                                          <span className={`px-2 py-1 text-xs rounded-full ${
                                                item.badge === 'NEW'
                                                      ? 'bg-red-500 text-white'
                                                      : 'bg-gray-700 text-gray-300'
                                          }`}
                                          >
                                                {item.badge}
                                          </span>
                                    )}
                              </a>
                        ))}
                  </nav>
            </aside>
      );
}

export default Menu;
