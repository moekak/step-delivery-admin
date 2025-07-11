import React, { useState } from 'react'

function InflowActionDetailMainContent() {
  const [activeTab, setActiveTab] = useState('statistics') // 'statistics' or 'users'
  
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

  // ダミーのユーザーデータ
  const users = [
    { id: 1, name: '田中太郎', email: 'tanaka@example.com', addedAt: '2024-03-15 14:23:45', pageView: 5 },
    { id: 2, name: '佐藤花子', email: 'sato@example.com', addedAt: '2024-03-15 13:15:22', pageView: 3 },
    { id: 3, name: '山田次郎', email: 'yamada@example.com', addedAt: '2024-03-15 11:45:10', pageView: 8 },
    { id: 4, name: '鈴木美咲', email: 'suzuki@example.com', addedAt: '2024-03-14 16:30:55', pageView: 2 },
    { id: 5, name: '高橋健一', email: 'takahashi@example.com', addedAt: '2024-03-14 15:20:33', pageView: 6 },
    { id: 6, name: '渡辺由美', email: 'watanabe@example.com', addedAt: '2024-03-14 10:15:44', pageView: 4 },
    { id: 7, name: '伊藤大輔', email: 'ito@example.com', addedAt: '2024-03-13 17:45:22', pageView: 7 },
    { id: 8, name: '中村愛子', email: 'nakamura@example.com', addedAt: '2024-03-13 14:30:11', pageView: 3 },
  ]

  // 合計値
  const totals = {
    pageViews: 8234,
    newFriends: 547
  }

  return (
    <div className="max-w-7xl mx-auto  ">
      {/* ヘッダー部分 */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{selectedAction.actionName}</h1>
          <button className="text-gray-500 hover:text-gray-700">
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

      {/* タブ */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('statistics')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'statistics'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            数値情報
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'users'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            友達一覧
          </button>
        </nav>
      </div>

      {/* タブコンテンツ */}
      {activeTab === 'statistics' ? (
        <div>
          {/* 合計表示 */}
          {/* <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-blue-50 rounded-lg">
            <div className="text-center">
              <div className="text-sm text-gray-600">総ページビュー数</div>
              <div className="text-2xl font-bold text-blue-600">{totals.pageViews.toLocaleString()}</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-600">総友達追加数</div>
              <div className="text-2xl font-bold text-green-600">{totals.newFriends.toLocaleString()}</div>
            </div>
          </div>
           */}
          {/* 日別データテーブル */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    年月日
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ページビュー数
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    新規友達追加
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {dailyStats.map((day, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-left">
                      {day.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {day.pageViews.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {day.newFriends.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div>
          {/* 友達一覧テーブル */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    名前
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    メールアドレス
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    追加日時
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ページビュー
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user, index) => (
                  <tr key={user.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <i className="fas fa-user text-gray-500"></i>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.addedAt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.pageView.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default InflowActionDetailMainContent