import { useEffect } from 'react'
import { Skeleton } from '@mui/material'
import { useTagCommonContext } from '../../../tag/context/TagCommonContext'
import { useTagFetch } from "./../../../tag/hook/useTagFetch"

function InflowAnalysisMainContent() {
      const { mutate, isPending } = useTagFetch()
      const { tags } = useTagCommonContext()

      useEffect(() => {
            mutate()
      }, [])

      // Skeletonコンポーネント
      const SkeletonCard = () => (
            <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                        <Skeleton variant="circular" width={16} height={16} className="mr-2" />
                        <Skeleton variant="text" width={120} height={20} />
                  </div>
                  <Skeleton variant="text" width={80} height={32} className="mb-1" />
                  <Skeleton variant="text" width={100} height={16} />
            </div>
      )

      return (
            <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">流入経路別分析</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {isPending ? (
                                    // ローディング中はSkeletonを表示
                                    Array.from({ length: 6 }).map((_, index) => (
                                          <SkeletonCard key={index} />
                                    ))
                              ) : (
                                    // データロード完了後は実際のデータを表示
                                    tags.map(tag => {
                                          return (
                                                <div key={tag.id} className="p-4 border rounded-lg">
                                                      <div className="flex items-center mb-2">
                                                            <div
                                                                  className="w-4 h-4 rounded-full mr-2"
                                                                  style={{ backgroundColor: tag.tag_color }}
                                                            />
                                                            <span className="font-medium">{tag.tag_name}</span>
                                                      </div>
                                                      <div className="text-2xl font-semibold text-gray-900">{tag.tag_user.length}人</div>
                                                      <div className="text-sm text-gray-500">{tag.inflow_action_tags.length}アクション</div>
                                                </div>
                                          )
                                    })
                              )}
                        </div>
                  </div>
            </div>
      )
}

export default InflowAnalysisMainContent