import { useRef, useState } from "react";
import { createPortal } from 'react-dom';
import { useUserContext } from "../context/UserContext"
import { useCommonContext } from "../../../context/CommonContext";

function UserRow({ user }) {
      const {setSelectedUser} = useUserContext()
      const {setOpenModal, setModalMenu, setOpenMenu, openMenu, menuId, setMenuId} = useCommonContext()
      const timeoutRef = useRef(null);
      const buttonRef = useRef(null);
      const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

      const handleMouseEnter = () => {
            clearTimeout(timeoutRef.current);
            setOpenMenu(true);
            setMenuId(user.id);
      };

      const handleMouseLeave = () => {
            timeoutRef.current = setTimeout(() => {
                  setOpenMenu(false);
                  setMenuId(null);
            }, 100);
      };

      const handleMenuClick = () => {
            if (buttonRef.current) {
                  const rect = buttonRef.current.getBoundingClientRect();
                  setMenuPosition({
                        top: rect.bottom + window.scrollY,
                        left: rect.right - 192 + window.scrollX // 192px = w-48
                  });
            }
            setOpenMenu(true);
            setMenuId(user.id);
      };

      // メニューコンポーネント
      const DropdownMenu = () => {
            if (!openMenu || menuId !== user.id) return null;

            return createPortal(
                  <div 
                        className="fixed w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
                        style={{
                              top: `${menuPosition.top}px`,
                              left: `${menuPosition.left}px`
                        }}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                  >
                        <div className="py-1">
                              <button
                                    className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                    onClick={() => {
                                          setOpenModal(true)
                                          setModalMenu("userEdit")
                                          setSelectedUser(user);
                                          setOpenMenu(false);
                                          setMenuId(null);
                                    }}
                              >
                                    <i className="fas fa-edit mr-3 text-blue-600"></i>
                                    編集
                              </button>
                              <button
                                    className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                    onClick={() => {
                                          setOpenModal(true)
                                          setModalMenu("userDetail")
                                          setSelectedUser(user);
                                          setOpenMenu(false);
                                          setMenuId(null);
                                    }}
                              >
                                    <i className="fas fa-chart-bar mr-3 text-green-600"></i>
                                    詳細
                              </button>
                        </div>
                  </div>,
                  document.body
            );
      };

      console.log(user.tag_users.length);
      
      return (
            <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 max-w-[200px]">
                        <div className="flex items-center">
                              <img src={user.user_picture} alt={user.name} className="w-8 h-8 rounded-full mr-3"/>
                              <div className="text-sm">
                                    <p className="text-sm font-medium text-gray-900">{user.line_name}</p>
                              </div>
                        </div>
                  </td>
                  <td className="px-6 py-4">
                        <span className="text-sm text-gray-900 font-medium">{user.chat_user_details?.ad_code ?? "未定"}</span>
                  </td>
                  <td className="px-6 py-4 max-w-[500px]">
                        <div className="flex gap-1 flex-wrap max-w-[300px]">
                              {user.tag_users.slice(0, 2).map((tag, idx) => (
                                    <span key={idx} className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full font-medium">
                                          <div className="w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: tag.tag.tag_color }} />
                                          {tag.tag.tag_name}
                                    </span>
                              ))}

                              {user.tag_users.length >= 3 && (
                                    <span className="inline-flex items-center px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded-full font-medium cursor-pointer" onClick={()=>{
                                          setModalMenu("userDetail")
                                          setOpenModal(true)
                                          setSelectedUser(user)
                                    }}>
                                          +{user.tag_users.length - 2}件
                                    </span>
                              )}
                        </div>
                  </td>
                  <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                              <span className="text-sm text-gray-900 font-medium">{user.chat_user_details?.access_count ?? 0}回</span>
                        </div>
                  </td>
                  <td className="px-6 py-4">
                        <p className="text-sm text-gray-900 font-medium">{user.chat_user_details?.last_accessed_at_formatted}</p>
                  </td>
                  <td className="px-6 py-4">
                        <p className="text-sm text-gray-900 font-medium">{user.created_at_formatted}</p>
                  </td>
                  <td className="px-6 py-4">
                        <div className="relative action-menu inline-block">
                              <button 
                                    ref={buttonRef}
                                    className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors" 
                                    title="メニュー"
                                    onClick={handleMenuClick}
                              >
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                    </svg>
                              </button>
                              <DropdownMenu />
                        </div>
                  </td>
            </tr>
      )
}

export default UserRow