import React, { useEffect, useState } from 'react'
import Menu from '../../../components/ui/Menu'
import TagCreateModal from './modal/TagCreateModal'
import TagList from './TagList'
import { useCreateTagFolder } from '../hook/useCreateTagFolder'
import { useParams } from 'react-router-dom'
import { useTagFetch } from '../hook/useTagFetch'
import { Alert, AlertTitle, Skeleton, Snackbar} from '@mui/material'
import { useTagCommonContext } from '../context/TagCommonContext'
import TagEditModal from './modal/TagEditModal'
import TagDeleteModal from './modal/TagDeleteModal'
import TagFolderDelete from './modal/TagFolderDelete'
import { useCommonContext } from '../../../context/CommonContext'
import TagSearch from './TagSearch'
import ErrorDialog from '../../../components/ui/ErrorDialog'

function Tag() {
      const {isPending, mutate} = useTagFetch("byFolder")
      const {successMessage, openModal, isFetchError} = useCommonContext()
      const {tags, isTagEditSuccess, isTagDeleteSuccess, isTagFolderDeleteSuccess,setTotalTagsCount, originalTags} = useTagCommonContext()


      // タグデータ
      // const [tags, setTags] = useState([
      //       { id: 1, name: '新規顧客', color: '#059669', count: 234, createdAt: '2024-01-15', description: '初めて購入したお客様' },
      //       { id: 2, name: 'VIP会員', color: '#dc2626', count: 56, createdAt: '2024-01-10', description: '年間10万円以上購入' },
      //       { id: 3, name: '休眠顧客', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '3ヶ月以上購入なし' },
      //       { id: 4, name: 'アクティブユーザー', color: '#2563eb', count: 456, createdAt: '2024-01-05', description: '週1回以上アクセス' },
      //       { id: 5, name: 'キャンペーン参加者', color: '#7c3aed', count: 89, createdAt: '2024-01-03', description: '最新キャンペーンに参加' },
      // ])
      

      const [activeTab] = useState('tags')
      const {fetchTagFolder } = useCreateTagFolder()
      const {setOpenModal, setModalMenu, modalMenu} = useCommonContext()
      const {id} = useParams()

      useEffect(()=>{
            fetchTagFolder({"account_id":id})
      }, [])

      useEffect(()=>{
            mutate()
      }, [])

return (
      <>
            <div className="flex h-screen bg-gray-50">
                  {/* スライドメニュー */}
                  <Menu />
                  <div className="flex-1 flex flex-col overflow-hidden">
                        {/* ヘッダー */}
                        <div className="bg-white border-b border-gray-200">
                              <div className="px-6 py-4">
                                    <div className="flex items-center justify-between">
                                          <div>
                                                <h1 className="text-2xl font-semibold text-gray-900 text-left">タグ管理</h1>
                                          </div>
                                          {activeTab === 'tags' && (
                                                isPending ? (
                                                      <Skeleton variant="rectangular" width={120} height={40} />
                                                ) : (
                                                      <button
                                                      onClick={(e)=>{
                                                            setModalMenu("tagCreate")
                                                            setOpenModal(true)
                                                      }}
                                                            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                                                      >
                                                            <i className="fas fa-plus mr-2"></i>
                                                            新規タグ作成
                                                      </button>
                                                )
                                          )}
                                    </div>
                              </div>
                        </div>

                        {/* メインコンテンツ */}
                        <div className="flex-1 overflow-y-auto bg-gray-50">
                              {isFetchError && !isPending && (
                                    <ErrorDialog  mutate={mutate}/>
                              )}

                              {(isTagEditSuccess || isTagDeleteSuccess || isTagFolderDeleteSuccess) && (
                                    <Snackbar open={open} autoHideDuration={6000} anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
                                          <Alert severity="success" variant="filled" sx={{ width: '100%' }}>
                                                {successMessage}
                                          </Alert>
                                    </Snackbar>
                              )}
                              <div className="max-w-7xl mx-auto px-6 py-6">
                                    {/* 検索バー */}
                                    <TagSearch isPending={isPending}/>

                                    {/* タグ一覧タブ */}
                                    {activeTab === 'tags' && (
                                          <>
                                                {/* タグリスト（テーブル形式） */}
                                                {isPending ? (
                                                      // TagListのスケルトン
                                                      <div className="bg-white rounded-lg border border-gray-200">
                                                            <div className="p-6">
                                                                  <Skeleton variant="text" width={150} height={24} className="mb-4" />
                                                                  <div className="space-y-4">
                                                                        {[...Array(5)].map((_, index) => (
                                                                              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                                                                    <div className="flex items-center space-x-3">
                                                                                          <Skeleton variant="rectangular" width={16} height={16} />
                                                                                          <Skeleton variant="text" width={100} height={20} />
                                                                                          <Skeleton variant="text" width={60} height={16} />
                                                                                    </div>
                                                                                    <div className="flex items-center space-x-4">
                                                                                          <Skeleton variant="text" width={80} height={16} />
                                                                                          <Skeleton variant="text" width={60} height={16} />
                                                                                          <div className="flex space-x-2">
                                                                                                <Skeleton variant="rectangular" width={32} height={32} />
                                                                                                <Skeleton variant="rectangular" width={32} height={32} />
                                                                                          </div>
                                                                                    </div>
                                                                              </div>
                                                                        ))}
                                                                  </div>
                                                            </div>
                                                      </div>
                                                ) : (
                                                      <TagList tags={tags}/>
                                                )}
                                          </>
                                    )}
                              </div>
                        </div>
                  </div>

                  {/* タグ作成モーダル */}
                  {(openModal && modalMenu === "tagCreate") && <TagCreateModal/>}
                  {/* タグ編集モーダル */}
                  {(openModal && modalMenu === "tagEdit") &&  <TagEditModal/>}
                  {/* タグ削除モーダル */}
                  {(openModal && modalMenu == "tagDelete") &&  <TagDeleteModal/>}
                  {/* タグフォルダ削除モーダル */}
                  {(openModal && modalMenu == "tagFolderDelete")  &&  <TagFolderDelete/>}


            </div>
      </>
)
}

export default Tag