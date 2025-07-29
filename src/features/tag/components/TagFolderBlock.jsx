import React, { useEffect, useRef, useState } from 'react'
import { useTagCommonContext } from '../context/TagCommonContext';
import { useParams } from 'react-router-dom';
import { useTagFetchByScroll } from '../hook/useTagFetchByScroll';

function TagFolderBlock({folderName, tagList, isCollapsed, toggleFolder}) {
      const {setShowFolderDeleteModal, setShowTagEditModal, setShowTagDeleteModal, setSelectedFolderName, setSelectedTagId, isAllData, setIsAllData} = useTagCommonContext()
      const [isBottom, setIsBottom] = useState(false)
      const skipCount = useRef(0)
      const id = useParams()
      const [data, setData] = useState({})
      const {isPending, mutate, count} = useTagFetchByScroll()

      console.log(isAllData);
      

      // const tagsRef = useRef(null)
      // useEffect(()=>{
      //       const content = tagsRef.current
      //       const handleScroll = () => {
      //             if (content.scrollTop + content.clientHeight >= content.scrollHeight) {
      //                   console.log('ボックスの一番下に到達！');
      //                   skipCount.current += 5
      //                   setData({
      //                         "account_id" : id["id"],
      //                         "count":skipCount.current,
      //                         "tag_folder_id" : tagsRef.current.dataset.id
      //                   })

      //                   setIsBottom(true)
      //             }
      //       };

      //       content.addEventListener('scroll', handleScroll);
      //       return () => content.removeEventListener('scroll', handleScroll);
      // },[])

      // useEffect(()=>{
      //       if (isBottom && data && !isAllData[data["tag_folder_id"]]) {
      //             console.log("222");
      //             mutate(data);
      //             if(count == 0){
      //                   setIsAllData(prev => ({
      //                         ...prev,
      //                         [data["tag_folder_id"]]: true
      //                   }));
      //             }
      //             setIsBottom(false); // 一度だけ呼び出すためにフラグを戻す
      //       }
      // },[isBottom])

      // useEffect(()=>{
      //       console.log(isAllData);
            
      // },[isAllData])
      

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
                                                setShowFolderDeleteModal(true);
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
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                      <div className="flex items-center">
                                                            <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: tag.tag_color }}/>
                                                            <span className="text-sm font-medium text-gray-900">{tag.tag_name}</span>
                                                      </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500 text-left">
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
                                                                  setShowTagEditModal(true);
                                                                  setSelectedTagId(tag.id)
                                                            }}>
                                                            編集
                                                      </button>
                                                      <button className="text-red-600 hover:text-red-900"
                                                            onClick={()=>{
                                                                  setShowTagDeleteModal(true);
                                                                  setSelectedTagId(tag.id)
                                                            }}>
                                                            削除
                                                      </button>
                                                </td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </div>

                  {isPending && (
                        <div className='flex items-center justify-center my-6'>
                              <div role="status">
                                    <svg aria-hidden="true" class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                                          <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                                    </svg>
                                    <span class="sr-only">Loading...</span>
                              </div>
                        </div>
                  )}
            </div>
      )
}

export default TagFolderBlock