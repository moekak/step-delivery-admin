import  { useRef } from 'react'
import { useCommonContext } from '../../../../context/CommonContext';
import { useInflowActionContext } from '../../context/InflowActionContext';


function InflowActionList({folderName, actionList, isCollapsed, toggleFolder}) {
      const {setOpenModal, setModalMenu, setOpenMenu, openMenu, menuId, setMenuId} = useCommonContext()
      const {setActiveTab,setSelectedInflowAction,setSelectedFolder } = useInflowActionContext()

      const timeoutRef = useRef(null);

      const handleMouseEnter = () => {
            clearTimeout(timeoutRef.current); // 早めに戻ってきたらキャンセル
            setOpenMenu(true);
            // menuIdは既にsetMenuIdで設定されているのでここでは設定しない
      };

      const handleMouseLeave = () => {
            timeoutRef.current = setTimeout(() => {
                  setOpenMenu(false);
                  setMenuId(null);
            }, 100); // 0.1秒後に閉じる
      };

      console.log(actionList);
      
      return (
            <div key={folderName} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                  {/* フォルダヘッダー */}
                  <div className="bg-blue-50 border-b border-blue-100 px-6 py-3">
                        <div className="flex items-center justify-between relative
                        ">
                              <div className="flex items-center sticky top-0">
                                    <h3 className="text-sm font-semibold text-blue-900">{folderName}</h3>
                                    <span className="ml-2 text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                          {actionList[0]["inflow_actions"].length}個のアクション
                                    </span>
                              </div>
                              <div className="flex items-center gap-2">
                                    <button 
                                          className="text-blue-500 hover:text-red-600 text-xs transition-colors duration-200 p-1 rounded hover:bg-blue-100"
                                          onClick={()=>{
                                                setOpenModal(true);
                                                setModalMenu("inflowActionFolderDelete");
                                                setSelectedFolder(actionList[0])
                                          }}
                                          title="フォルダを削除"
                                    >
                                          <i className="fas fa-trash"></i>
                                    </button>

                                    {/* 折りたたみボタン */}
                                    <button 
                                          className="text-blue-600 hover:text-blue-800 text-xs transition-transform duration-200 p-1 rounded hover:bg-blue-100"
                                          onClick={() => toggleFolder(folderName)}
                                          title={isCollapsed ? 'フォルダを展開' : 'フォルダを折りたたむ'}
                                    >
                                          <i className={`fas fa-chevron-down transform ${isCollapsed ? '-rotate-90' : 'rotate-0'}`}></i>
                                    </button>
                              </div>
                        </div>
                  </div>
                  
                  <div className={`transition-all duration-300 ease-in-out ${isCollapsed ? 'max-h-0 overflow-hidden' : 'max-h-full'}`}>
                        <div className="overflow-x-auto">
                              <table className="min-w-full">
                                    <thead className="bg-gray-50">
                                          <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">アクション名</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">タグ</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">コード</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">追加数</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">友達追加率</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">作成日</th>
                                                <th className="relative px-6 py-3"><span className="sr-only">アクション</span></th>
                                          </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                          {actionList[0]["inflow_actions"].map(action => (
                                                <tr key={action.id} className="hover:bg-gray-50 transition-colors duration-150">
                                                      <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="flex items-center">
                                                                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                                                        <i className="fas fa-bolt text-blue-600"></i>
                                                                  </div>
                                                                  <div className="ml-4">
                                                                        <div className="text-sm font-medium text-gray-900">{action.action_name}</div>
                                                                  </div>
                                                            </div>
                                                      </td>
                                                      <td className="px-6 py-4">
                                                            <div className="flex flex-wrap gap-1">
                                                                  {action.inflow_action_tags.map((tag)=>{
                                                                        return(
                                                                              <span key={tag["tag"].id} className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full font-medium">
                                                                                    <div className="w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: tag["tag"].tag_color }} />
                                                                                    {tag["tag"]["tag_name"]}
                                                                              </span>  
                                                                        )
                                                                  })}
                                                            </div>
                                                      </td>
                                                      <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="text-sm font-medium text-gray-900">{action.ad_code}</div>
                                                      </td>
                                                      <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="text-sm font-medium text-gray-900">{action.addedFriendCount}人</div>
                                                      </td>
                                                      <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="text-sm font-medium text-gray-900">
                                                                  {/* 友達追加率の計算 (仮でpage_viewsプロパティがあると仮定) */}
                                                                  {action.addedFriendPercent}%
                                                            </div>
                                                      </td>
                                                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{action.created_at_formatted}</td>
                                                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                            <div
                                                                  className="relative action-menu inline-block"
                                                                  onClick={()=>{
                                                                        setOpenMenu(true)
                                                                        setMenuId(action.id);
                                                                  }}
                                                                  onMouseEnter={handleMouseEnter}
                                                                  onMouseLeave={handleMouseLeave}
                                                            >
                                                                  <button className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors" title="メニュー">
                                                                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                                                              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                                                        </svg>
                                                                  </button>

                                                                  {openMenu && menuId === action.id && (
                                                                        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
                                                                        >
                                                                              <div className="py-1">
                                                                                    <button
                                                                                          onClick={() => {
                                                                                                setModalMenu("inflowURL")
                                                                                                setOpenModal(true)
                                                                                                setSelectedInflowAction(action)
                                                                                                setOpenMenu(false);
                                                                                                setMenuId(null);
                                                                                          }}
                                                                                          className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                                                    >
                                                                                          <i className="fas fa-link mr-3 text-purple-600"></i>
                                                                                          URLを表示
                                                                                    </button>
                                                                                    <button
                                                                                          onClick={() => {
                                                                                                setModalMenu("inflowActionEdit")
                                                                                                setOpenModal(true)
                                                                                                setSelectedInflowAction(action)
                                                                                                setOpenMenu(false);
                                                                                                setMenuId(null);
                                                                                          }}
                                                                                          className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                                                    >
                                                                                          <i className="fas fa-edit mr-3 text-blue-600"></i>
                                                                                          編集
                                                                                    </button>
                                                                                    <button
                                                                                          onClick={() => {
                                                                                                setActiveTab("detail")
                                                                                                setOpenMenu(false);
                                                                                                setMenuId(null);
                                                                                                setSelectedInflowAction(action)
                                                                                          }}
                                                                                          className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                                                    >
                                                                                          <i className="fas fa-chart-bar mr-3 text-green-600"></i>
                                                                                          詳細
                                                                                    </button>
                                                                                    <button
                                                                                          onClick={() => {
                                                                                                setModalMenu("inflowActionDelete")
                                                                                                setOpenModal(true)
                                                                                                setSelectedInflowAction(action)
                                                                                                setOpenMenu(false);
                                                                                                setMenuId(null);
                                                                                          }}
                                                                                          className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left"
                                                                                    >
                                                                                          <i className="fas fa-trash mr-3 text-red-600"></i>
                                                                                          削除
                                                                                    </button>
                                                                              </div>
                                                                        </div>
                                                                  )}
                                                            </div>
                                                      </td>
                                                </tr>
                                          ))}
                                    </tbody>
                              </table>
                        </div>
                  </div>
      
            </div>
            
      );
}

export default InflowActionList