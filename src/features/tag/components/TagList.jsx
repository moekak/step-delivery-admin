
import { useEffect, useState } from 'react'
import TagFolderBlock from './TagFolderBlock'
import { useCommonContext } from '../../../context/CommonContext'
import { useTagCommonContext } from '../context/TagCommonContext'


// メインコンポーネント
function TagList({tags}) {
      const {setOpenModal, setModalMenu} = useCommonContext()
      // 折りたたみ用のstateを追加
      const [collapsedFolders, setCollapsedFolders] = useState({})
      const [tagsLength, setTagsLength] = useState(0)
      const {isSearching} = useTagCommonContext()

      // フォルダの折りたたみ状態をトグル
      const toggleFolder = (folderName) => {
            setCollapsedFolders(prev => ({
                  ...prev,
                  [folderName]: !prev[folderName]
            }))
      }


      useEffect(()=>{
            setTagsLength(()=>{
                  return Object.entries(tags).reduce((acc, [folderName, tags])=>{
                        if(tags.length > 0) acc += tags.length
                        return acc
                  },0)
            })
      }, [tags])


      
      return (
            
            <div className="space-y-6">
                  {Object.entries(tags).length > 0 && (
                        Object.entries(tags).map(([folderName, tagList]) => {
                              if(tagList.length > 0){
                                    const isCollapsed = collapsedFolders[folderName] || false
                                    return (
                                          <TagFolderBlock folderName={folderName} tagList={tagList} isCollapsed={isCollapsed} toggleFolder={toggleFolder}/>
                                    )
                              }
                        })
                  )}

                  {/* タグが存在しない場合の表示 */}
                  {(tags.length === 0 || tagsLength == 0) && (
                        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                              <i className="fas fa-tags text-gray-400 text-3xl mb-4"></i>
                              <h3 className="text-lg font-medium text-gray-900 mb-2">
                                    {isSearching ? '該当のタグが見つかりません' : 'タグがまだありません'}
                              </h3>
                              <p className="text-gray-500 mb-4">
                                    {isSearching ? '別のキーワードを試してください。' : '最初のタグを作成して、ユーザーを整理しましょう。'}
                              </p>

                              {!isSearching && (
                                    <button
                                          onClick={() => {
                                                setOpenModal(true);
                                                setModalMenu("tagCreate");
                                          }}
                                          className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                                    >
                                          <i className="fas fa-plus mr-2"></i>
                                          新規タグ作成
                                    </button>
                              )}
                        </div>
                  )}
            </div>
      )
}
export default TagList