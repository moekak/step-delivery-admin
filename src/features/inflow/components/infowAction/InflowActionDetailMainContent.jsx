
import { useNavigate } from 'react-router-dom'

function InflowActionDetailMainContent() {
      const navigate = useNavigate()

      // ダミーのアクションデータ
      const selectedAction = {
            id: 1,
            actionName: '新規ユーザー獲得キャンペーン',
            status: 'active',
            tags: [
                  { id: 1, name: 'キャンペーン', color: '#3B82F6' },
                  { id: 2, name: '重要', color: '#EF4444' }
            ],
            createdDate: '2024-01-15'
      }

      // ダミーの日別統計データ
      const dailyStats = [
            { date: '2024年3月15日', pageViews: 1234, newFriends: 89 },
            { date: '2024年3月14日', pageViews: 1156, newFriends: 78 },
            { date: '2024年3月13日', pageViews: 987, newFriends: 65 },
            { date: '2024年3月12日', pageViews: 1345, newFriends: 92 },
            { date: '2024年3月11日', pageViews: 1098, newFriends: 71 },
            { date: '2024年3月10日', pageViews: 876, newFriends: 54 },
            { date: '2024年3月9日', pageViews: 1432, newFriends: 98 },
      ]

      return (
            <div className="max-w-7xl mx-auto  ">
                  {/* ヘッダー部分 */}
                  <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                              <h1 className="text-2xl font-bold text-gray-900">{selectedAction.actionName}</h1>
                              <button className="text-gray-500 hover:text-gray-700" onClick={()=> navigate(-1)}>
                                    <i className="fas fa-arrow-left mr-2"></i>
                                    戻る
                              </button>
                        </div>
                        
                        {/* アクション情報 */}
                        <div className="flex items-center gap-4">
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                    selectedAction.status === 'active' ? 'bg-green-100 text-green-800' :
                                    selectedAction.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                              }`}>
                                    {selectedAction.status === 'active' ? 'アクティブ' :
                                    selectedAction.status === 'paused' ? '一時停止' : '完了'}
                              </span>
                              <div className="flex gap-2">
                                    {selectedAction.tags.map(tag => (
                                          <span
                                                key={tag.id}
                                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                                style={{ 
                                                      backgroundColor: `${tag.color}20`,
                                                      color: tag.color
                                                }}
                                          >
                                          {tag.name}
                                          </span>
                                    ))}
                              </div>
                              <span className="text-sm text-gray-500">作成日: {selectedAction.createdDate}</span>
                        </div>
                  </div>


                  {/* 日別データテーブル */}
                  <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <table className="min-w-full">
                              <thead className="bg-gray-50">
                                    <tr>
                                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">年月日</th>
                                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">ページビュー数</th>
                                          <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">新規友達追加</th>
                                    </tr>
                              </thead>
                              <tbody className="bg-white divide-y divide-gray-200">
                                    {dailyStats.map((day, index) => (
                                          <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-left">{day.date}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">{day.pageViews.toLocaleString()}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">{day.newFriends.toLocaleString()}</td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </div>
            </div>
      )
}

export default InflowActionDetailMainContent