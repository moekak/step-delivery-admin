
import { useTagCommonContext } from '../context/TagCommonContext'
import { useEffect, useState } from 'react'
import TagEditModal from './modal/TagEditModal'
import TagDeleteModal from './modal/TagDeleteModal'
import TagFolderDelete from './modal/TagFolderDelete'
import TagFolderBlock from './TagFolderBlock'


// メインコンポーネント
function TagList() {
      const {tags, setSelectedTagId, setShowTagEditModal, setShowFolderDeleteModal, setShowTagDeleteModal, setSelectedFolderName, setShowTagCreateModal, searchedTags } = useTagCommonContext()

            // 折りたたみ用のstateを追加
      const [collapsedFolders, setCollapsedFolders] = useState({})

      // フォルダの折りたたみ状態をトグル
      const toggleFolder = (folderName) => {
            setCollapsedFolders(prev => ({
                  ...prev,
                  [folderName]: !prev[folderName]
            }))
      }

      return (
            
            <div className="space-y-6">
                  {Object.entries(searchedTags).length > 0 ? (
                        Object.entries(searchedTags).map(([folderName, tagList]) => {
                              const isCollapsed = collapsedFolders[folderName] || false
                              return (
                                    <TagFolderBlock folderName={folderName} tagList={tagList} isCollapsed={isCollapsed} toggleFolder={toggleFolder}/>
                              )
                        })
                  ):
                        Object.entries(tags).map(([folderName, tagList]) => {
                              const isCollapsed = collapsedFolders[folderName] || false
                              return (
                                    <TagFolderBlock folderName={folderName} tagList={tagList} isCollapsed={isCollapsed} toggleFolder={toggleFolder}/>
                              )
                        })
                  }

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


            </div>
      )
}
export default TagList