import React, { useState } from 'react'
import Menu from '../../components/ui/Menu'

// ステップ配信詳細画面コンポーネント
function StepDeliveryDetail() {
  const [activeTab, setActiveTab] = useState('active')

  // ダミーデータ
  const scenario = {
    id: 1,
    name: 'ウェルカムメッセージ',
    description: '新規友だち追加時の自動配信',
    status: 'active',
    targetTags: ['新規顧客'],
    createdAt: '2024-01-15',
    lastUpdated: '2024-03-10',
    totalUsers: 1234,
    completedUsers: 556,
    activeUsers: 678,
    conversionRate: 45.2
  }

  // 配信中ユーザーのダミーデータ
  const activeUsers = [
    {
      id: 1,
      name: '田中太郎',
      currentStep: 2,
      currentStepName: '商品紹介',
      status: 'active',
      tags: ['新規顧客', 'VIP'],
      startDate: '2024-03-10',
      nextSendDate: '2024-03-13 10:00'
    },
    {
      id: 2,
      name: '佐藤花子',
      currentStep: 1,
      currentStepName: '友だち追加お礼',
      status: 'active',
      tags: ['新規顧客'],
      startDate: '2024-03-11',
      nextSendDate: '2024-03-12 10:00'
    },
    {
      id: 3,
      name: '鈴木一郎',
      currentStep: 3,
      currentStepName: '特別クーポン',
      status: 'active',
      tags: ['新規顧客', 'リピーター'],
      startDate: '2024-03-09',
      nextSendDate: '2024-03-14 15:00'
    }
  ]

  // 完了ユーザーのダミーデータ
  const completedUsers = [
    {
      id: 4,
      name: '山田花子',
      currentStep: 3,
      currentStepName: '完了',
      status: 'completed',
      tags: ['新規顧客', 'VIP'],
      startDate: '2024-03-01',
      completedDate: '2024-03-05',
      converted: true
    },
    {
      id: 5,
      name: '高橋次郎',
      currentStep: 3,
      currentStepName: '完了',
      status: 'completed',
      tags: ['新規顧客'],
      startDate: '2024-03-02',
      completedDate: '2024-03-06',
      converted: false
    },
    {
      id: 6,
      name: '伊藤三郎',
      currentStep: 3,
      currentStepName: '完了',
      status: 'completed',
      tags: ['新規顧客', 'リピーター'],
      startDate: '2024-02-28',
      completedDate: '2024-03-04',
      converted: true
    }
  ]

  const steps = [
    {
      id: 1,
      name: '友だち追加お礼',
      type: 'text',
      timing: '即座',
      content: '友だち追加ありがとうございます！',
      activeUsers: 678,
      completedUsers: 556,
      conversionRate: 89.2,
      sendDate: '2024-03-10 14:30',
      status: 'active'
    },
    {
      id: 2,
      name: '商品紹介',
      type: 'image',
      timing: '1日後',
      content: '人気商品をご紹介します',
      activeUsers: 456,
      completedUsers: 334,
      conversionRate: 67.8,
      sendDate: '2024-03-11 10:00',
      status: 'active'
    },
    {
      id: 3,
      name: '特別クーポン',
      type: 'coupon',
      timing: '3日後',
      content: '初回購入20%OFFクーポン',
      activeUsers: 234,
      completedUsers: 123,
      conversionRate: 52.5,
      sendDate: '2024-03-13 15:00',
      status: 'active'
    }
  ]

  const getStatusBadge = (status) => {
    const badges = {
      active: { bg: 'bg-green-100', text: 'text-green-800', label: '配信中' },
      paused: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: '一時停止' },
      draft: { bg: 'bg-gray-100', text: 'text-gray-800', label: '下書き' }
    }
    return badges[status] || badges.draft
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* サイドバー代替 */}
      <Menu/>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button 
                  onClick={() => window.history.back()}
                  className="mr-4 text-gray-600 hover:text-gray-900"
                >
                  <i className="fas fa-arrow-left text-lg"></i>
                </button>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-900">{scenario.name}</h1>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(scenario.status).bg} ${getStatusBadge(scenario.status).text}`}>
                  {getStatusBadge(scenario.status).label}
                </span>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <i className="fas fa-edit mr-2"></i>
                  編集
                </button>
              </div>
            </div>
          </div>

          {/* タブ */}
          <div className="px-6">
            <div className="flex space-x-8 border-b border-gray-200">
              <TabButton active={activeTab === 'active'} onClick={() => setActiveTab('active')}>
                配信中ユーザー <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">{scenario.activeUsers}</span>
              </TabButton>
              <TabButton active={activeTab === 'completed'} onClick={() => setActiveTab('completed')}>
                完了ユーザー <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{scenario.completedUsers}</span>
              </TabButton>
            </div>
          </div>
        </div>

        {/* メインコンテンツ */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 py-6">
            

            {activeTab === 'active' && (
              <div className="space-y-6">
                {/* 配信中ユーザー一覧 */}
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <table className="min-w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <input type="checkbox" className="rounded" />
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ユーザー名
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          現在のステップ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          タグ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          開始日
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          次回配信予定
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          アクション
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {activeUsers.map(user => (
                        <ActiveUserRow key={user.id} user={user} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'completed' && (
              <div className="space-y-6">
                {/* 完了ユーザー一覧 */}
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <table className="min-w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <input type="checkbox" className="rounded" />
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ユーザー名
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          CV結果
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          タグ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          開始日
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          完了日
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          アクション
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {completedUsers.map(user => (
                        <CompletedUserRow key={user.id} user={user} />
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-6">
                {/* ユーザー一覧テーブル */}
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <table className="min-w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <input type="checkbox" className="rounded" />
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ユーザー名
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          現在のステップ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ステータス
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          タグ
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          開始日
                        </th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          アクション
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <UserRow 
                        user={{
                          id: 1,
                          name: '田中太郎',
                          currentStep: 2,
                          status: 'active',
                          tags: ['新規顧客', 'VIP'],
                          startDate: '2024-03-10'
                        }}
                      />
                      <UserRow 
                        user={{
                          id: 2,
                          name: '佐藤花子',
                          currentStep: 3,
                          status: 'active',
                          tags: ['新規顧客'],
                          startDate: '2024-03-11'
                        }}
                      />
                      <UserRow 
                        user={{
                          id: 3,
                          name: '鈴木一郎',
                          currentStep: 1,
                          status: 'paused',
                          tags: ['新規顧客', 'リピーター'],
                          startDate: '2024-03-12'
                        }}
                      />
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// タブボタンコンポーネント
function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
        active 
          ? 'border-blue-500 text-blue-600' 
          : 'border-transparent text-gray-500 hover:text-gray-700'
      }`}
    >
      {children}
    </button>
  )
}

// 配信中ユーザー行コンポーネント
function ActiveUserRow({ user }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4">
        <input type="checkbox" className="rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center">
          <img src={`https://i.pravatar.cc/40?img=${user.id}`} alt={user.name} className="w-8 h-8 rounded-full mr-3"/>
          <div className="text-sm">
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div>
          <span className="text-sm text-gray-900 font-medium">ステップ {user.currentStep}</span>
          <p className="text-xs text-gray-500">{user.currentStepName}</p>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-wrap gap-1">
          {user.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full font-medium">
              <div className="w-2 h-2 rounded-full mr-1.5 bg-blue-500" />
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-gray-900 font-medium">{user.startDate}</p>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-gray-900 font-medium">{user.nextSendDate}</p>
      </td>
      <td className="px-6 py-4">
        <div className="relative action-menu">
          <button  
            className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors" 
            title="メニュー" 
            onClick={() => setShowMenu(!showMenu)}
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
              <div className="py-1">
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-eye mr-3 text-blue-600"></i>
                  詳細を見る
                </button>
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-pause mr-3 text-yellow-600"></i>
                  一時停止
                </button>
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-fast-forward mr-3 text-green-600"></i>
                  次のステップへ
                </button>
              </div>
            </div>
          )}
        </div>
      </td>
    </tr>
  )
}

// 完了ユーザー行コンポーネント
function CompletedUserRow({ user }) {
  const [showMenu, setShowMenu] = useState(false)

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4">
        <input type="checkbox" className="rounded" />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center">
          <img src={`https://i.pravatar.cc/40?img=${user.id}`} alt={user.name} className="w-8 h-8 rounded-full mr-3"/>
          <div className="text-sm">
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          user.converted 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {user.converted ? 'コンバージョン済み' : '未コンバージョン'}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-wrap gap-1">
          {user.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full font-medium">
              <div className="w-2 h-2 rounded-full mr-1.5 bg-blue-500" />
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-gray-900 font-medium">{user.startDate}</p>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-gray-900 font-medium">{user.completedDate}</p>
      </td>
      <td className="px-6 py-4">
        <div className="relative action-menu">
          <button  
            className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors" 
            title="メニュー" 
            onClick={() => setShowMenu(!showMenu)}
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
              <div className="py-1">
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-eye mr-3 text-blue-600"></i>
                  詳細を見る
                </button>
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-redo mr-3 text-green-600"></i>
                  再配信
                </button>
              </div>
            </div>
          )}
        </div>
      </td>
    </tr>
  )
}

export default StepDeliveryDetail