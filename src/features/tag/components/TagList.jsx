
import { useTagCommonContext } from '../context/TagCommonContext'
import { useState } from 'react'
import TagEditModal from './modal/TagEditModal'
import TagDeleteModal from './modal/TagDeleteModal'


// メインコンポーネント
function TagList() {
      const {tags, setSelectedTagId} = useTagCommonContext()
      const [showTagEditModal, setShowTagEditModal] = useState(false)
      const [showTagDeleteModal, setShowTagDeleteModal] = useState(false)

      return (
            <div className="space-y-6">
                  {Object.entries(tags).map(([folderName, tagList]) => (
                        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                              {/* フォルダヘッダー */}
                              <div className="bg-blue-50 border-b border-blue-100 px-6 py-3">
                                    <div className="flex items-center justify-between">
                                          <div className="flex items-center">
                                                {/* <i className={`${group.folder.id ? 'fas fa-folder' : 'fas fa-folder-open'} text-blue-600 mr-2`}></i> */}
                                                <h3 className="text-sm font-semibold text-blue-900">{folderName}</h3>
                                                <span className="ml-2 text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                                      {tagList.length}個のタグ
                                                </span>
                                          </div>
                                          <button className="text-blue-600 hover:text-blue-800 text-xs">
                                                <i className="fas fa-chevron-down"></i>
                                          </button>
                                    </div>
                              </div>
                              
                              {/* テーブル */}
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
                                                            220人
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
                  ))}
                  
                  {/* タグが存在しない場合の表示 */}
                  {tags.length === 0 && (
                        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                              <i className="fas fa-tags text-gray-400 text-3xl mb-4"></i>
                              <h3 className="text-lg font-medium text-gray-900 mb-2">タグがまだありません</h3>
                              <p className="text-gray-500 mb-4">最初のタグを作成して、ユーザーを整理しましょう。</p>
                              <button 
                                    onClick={() => setShowTagCreateModal(true)}
                                    className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                              >
                                    <i className="fas fa-plus mr-2"></i>
                                    新規タグ作成
                              </button>
                        </div>
                  )}


                  {/* タグ編集モーダル */}
                  {showTagEditModal &&  <TagEditModal setShowTagEditModal={setShowTagEditModal}/>}
                  {/* タグ削除モーダル */}
                  {showTagDeleteModal &&  <TagDeleteModal setShowTagDeleteModal={setShowTagDeleteModal}/>}
            </div>
      )
}
export default TagList