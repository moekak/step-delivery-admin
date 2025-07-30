
import { useTagCommonContext } from '../context/TagCommonContext';
import { useCommonContext } from '../../../context/CommonContext';

function TagFolderBlock({folderName, tagList, isCollapsed, toggleFolder}) {
      const {setOpenModal,setModalMenu} = useCommonContext()
      const {setSelectedFolderName, setSelectedTagId} = useTagCommonContext()

      console.log(tagList);
      

      return (
            
            <div key={folderName} className="bg-white rounded-lg border border-gray-200 overflow-auto">
                  {/* フォルダヘッダー */}
                  <div className="bg-blue-50 border-b border-blue-100 px-6 py-3">
                        <div className="flex items-center justify-between relative
                        ">
                              <div className="flex items-center sticky top-0">
                                    <h3 className="text-sm font-semibold text-blue-900">{folderName}</h3>
                                    <span className="ml-2 text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                          {tagList.length}個のタグ
                                    </span>
                              </div>
                              <div className="flex items-center gap-2">
                                    <button 
                                          className="text-blue-500 hover:text-red-600 text-xs transition-colors duration-200 p-1 rounded hover:bg-blue-100"
                                          onClick={() => {
                                                // フォルダ削除の処理
                                                setModalMenu("tagFolderDelete")
                                                setOpenModal(true);
                                                setSelectedTagId(tagList[0]["tag_folder_id"]);
                                                setSelectedFolderName(folderName);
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
                  
                  {/* テーブル - 折りたたみ可能 */}
                  <div className={`transition-all duration-300 ease-in-out ${isCollapsed ? 'max-h-0 overflow-hidden' : 'max-h-full'}`}>
                        <table className="min-w-full">
                              <thead className="bg-gray-50">
                                    <tr>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">タグ</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">説明</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ユーザー数</th>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">作成日</th>
                                          <th className="relative px-6 py-3"><span className="sr-only">アクション</span></th>
                                    </tr>
                              </thead>
                              <tbody className="bg-white divide-y divide-gray-200">
                                    {tagList.map((tag, tagIndex) => (
                                          <tr key={tag.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-left overflow-x-auto max-w-[250px]">
                                                      <div className="flex items-center">
                                                            <div
                                                                  className="w-3 h-3 rounded-full mr-3 flex-shrink-0"
                                                                  style={{ backgroundColor: tag.tag_color }}
                                                            />
                                                            <span className="text-sm font-medium text-gray-900">
                                                                  {tag.tag_name}
                                                            </span>
                                                      </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500 text-left overflow-x-auto  max-w-[400px]">
                                                      {tag.description || '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                      {tag["tag_user"]?.length || 0}人
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                      {tag.created_at_formatted}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                      <button className="text-gray-600 hover:text-gray-900 mr-3" 
                                                            onClick={()=>{
                                                                  setOpenModal(true);
                                                                  setSelectedTagId(tag.id)
                                                                  setModalMenu("tagEdit")
                                                            }}>
                                                            編集
                                                      </button>
                                                      <button className="text-red-600 hover:text-red-900"
                                                            onClick={()=>{
                                                                  setOpenModal(true);
                                                                  setSelectedTagId(tag.id)
                                                                  setModalMenu("tagDelete")
                                                            }}>
                                                            削除
                                                      </button>
                                                </td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </div>
            </div>
      )
}

export default TagFolderBlock