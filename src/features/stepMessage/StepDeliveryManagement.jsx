import React, { useState } from 'react'
import Menu from '../../components/ui/Menu'
import { useNavigate } from 'react-router-dom'


// ステップ配信管理メインコンポーネント
function StepDeliveryManagement() {
  const [activeTab, setActiveTab] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [showMenu, setShowMenu] = useState(null)
  const navigate = useNavigate()

  // ダミーデータ
  const [scenarios] = useState([
    {
      id: 1,
      name: 'ウェルカムメッセージ',
      description: '新規友だち追加時の自動配信',
      status: 'active',
      targetTags: ['新規顧客'],
      steps: 3,
      totalSent: 1234,
      conversionRate: 45.2,
      createdAt: '2024-01-15',
      lastUpdated: '2024-03-10'
    },
    {
      id: 2,
      name: '商品購入フォローアップ',
      description: '購入後のアフターフォロー',
      status: 'active',
      targetTags: ['購入者', 'VIP'],
      steps: 5,
      totalSent: 567,
      conversionRate: 67.8,
      createdAt: '2024-02-01',
      lastUpdated: '2024-03-12'
    },
    {
      id: 3,
      name: '休眠ユーザー掘り起こし',
      description: '30日以上アクセスのないユーザーへの配信',
      status: 'paused',
      targetTags: ['休眠顧客'],
      steps: 4,
      totalSent: 890,
      conversionRate: 12.3,
      createdAt: '2024-01-20',
      lastUpdated: '2024-02-28'
    },
    {
      id: 4,
      name: 'リピーター限定キャンペーン',
      description: '2回以上購入したユーザー向け特別オファー',
      status: 'active',
      targetTags: ['リピーター', 'VIP'],
      steps: 6,
      totalSent: 345,
      conversionRate: 78.9,
      createdAt: '2024-02-15',
      lastUpdated: '2024-03-14'
    },
    {
      id: 5,
      name: '誕生日お祝いメッセージ',
      description: '誕生月のユーザーへの特別メッセージ',
      status: 'draft',
      targetTags: ['誕生日'],
      steps: 2,
      totalSent: 0,
      conversionRate: 0,
      createdAt: '2024-03-01',
      lastUpdated: '2024-03-05'
    }
  ])

  const getStatusBadge = (status) => {
    const badges = {
      active: { bg: 'bg-green-100', text: 'text-green-800', label: '配信中' },
      paused: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: '一時停止' },
      draft: { bg: 'bg-gray-100', text: 'text-gray-800', label: '下書き' },
      completed: { bg: 'bg-blue-100', text: 'text-blue-800', label: '完了' }
    }
    return badges[status] || badges.draft
  }

  const filteredScenarios = scenarios.filter(scenario => {
    if (activeTab === 'all') return true
    return scenario.status === activeTab
  })

  const stats = {
    total: scenarios.length,
    active: scenarios.filter(s => s.status === 'active').length,
    paused: scenarios.filter(s => s.status === 'paused').length,
    draft: scenarios.filter(s => s.status === 'draft').length,
    totalSent: scenarios.reduce((sum, s) => sum + s.totalSent, 0),
    avgConversion: scenarios.filter(s => s.totalSent > 0).reduce((sum, s) => sum + s.conversionRate, 0) / scenarios.filter(s => s.totalSent > 0).length || 0
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Menu />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">ステップ配信管理</h1>
                <p className="text-sm text-gray-500 mt-1">自動配信シナリオの作成・管理</p>
              </div>
              <button 
                onClick={() => navigate("/create/stepMessage")}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <i className="fas fa-plus mr-2"></i>
                新規シナリオ作成
              </button>
            </div>
          </div>

          {/* タブ */}
          <div className="px-6">
            <div className="flex space-x-8 border-b border-gray-200">
              <TabButton active={activeTab === 'all'} onClick={() => setActiveTab('all')}>
                すべて <span className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded-full">{stats.total}</span>
              </TabButton>
              <TabButton active={activeTab === 'active'} onClick={() => setActiveTab('active')}>
                配信中 <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">{stats.active}</span>
              </TabButton>
              <TabButton active={activeTab === 'paused'} onClick={() => setActiveTab('paused')}>
                一時停止 <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">{stats.paused}</span>
              </TabButton>
              <TabButton active={activeTab === 'draft'} onClick={() => setActiveTab('draft')}>
                下書き <span className="ml-2 text-xs bg-gray-100 px-2 py-1 rounded-full">{stats.draft}</span>
              </TabButton>
            </div>
          </div>
        </div>

        {/* メインコンテンツ */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 py-6">
            {/* 統計カード */}
            {/* <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
              <StatCard icon="fas fa-layer-group" label="総シナリオ数" value={stats.total} />
              <StatCard icon="fas fa-play-circle" label="配信中" value={stats.active} color="green" />
              <StatCard icon="fas fa-paper-plane" label="総配信数" value={stats.totalSent.toLocaleString()} color="blue" />
              <StatCard icon="fas fa-percentage" label="平均CV率" value={`${stats.avgConversion.toFixed(1)}%`} color="purple" />
              <StatCard icon="fas fa-users" label="到達ユーザー" value="3,456" color="yellow" />
              <StatCard icon="fas fa-clock" label="今日の配信" value="234" color="gray" />
            </div> */}

            {/* シナリオテーブル */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      シナリオ名
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      対象タグ
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ステータス
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ステップ数
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      配信数
                    </th>
                    {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      CV率
                    </th> */}
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      最終更新
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      アクション
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredScenarios.map(scenario => (
                    <ScenarioRow 
                      key={scenario.id} 
                      scenario={scenario}
                      onMenuClick={(id) => setShowMenu(showMenu === id ? null : id)}
                      showMenu={showMenu === scenario.id}
                    />
                  ))}
                </tbody>
              </table>
            </div>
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

// 統計カードコンポーネント
function StatCard({ icon, label, value, color = 'gray' }) {
  const colorClasses = {
    gray: 'text-gray-400',
    green: 'text-green-500',
    blue: 'text-blue-500',
    purple: 'text-purple-500',
    yellow: 'text-yellow-500'
  }

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-600">{label}</p>
          <p className="text-xl font-semibold text-gray-900 mt-1">{value}</p>
        </div>
        <i className={`${icon} ${colorClasses[color]} text-xl`}></i>
      </div>
    </div>
  )
}

// シナリオ行コンポーネント
function ScenarioRow({ scenario, onMenuClick, showMenu }) {
  const statusBadge = {
    active: { bg: 'bg-green-100', text: 'text-green-800', label: '配信中' },
    paused: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: '一時停止' },
    draft: { bg: 'bg-gray-100', text: 'text-gray-800', label: '下書き' },
    completed: { bg: 'bg-blue-100', text: 'text-blue-800', label: '完了' }
  }[scenario.status]

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-6 py-4">
        <div>
          <p className="text-sm font-medium text-gray-900 text-left">{scenario.name}</p>
          <p className="text-xs text-gray-500 mt-1 text-left">{scenario.description}</p>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-wrap gap-1">
          {scenario.targetTags.map((tag, idx) => (
            <span key={idx} className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
              <div className="w-2 h-2 rounded-full mr-1.5 bg-blue-500" />
              {tag}
            </span>
          ))}
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusBadge.bg} ${statusBadge.text}`}>
          {statusBadge.label}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center">
          <i className="fas fa-layer-group text-gray-400 mr-2"></i>
          <span className="text-sm text-gray-900">{scenario.steps}ステップ</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className="text-sm text-gray-900">{scenario.totalSent.toLocaleString()}件</span>
      </td>
      {/* <td className="px-6 py-4">
        <div className="flex items-center">
          <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2 max-w-[60px]">
            <div 
              className={`h-2 rounded-full ${scenario.conversionRate >= 50 ? 'bg-green-500' : scenario.conversionRate >= 20 ? 'bg-yellow-500' : 'bg-red-500'}`}
              style={{ width: `${scenario.conversionRate}%` }}
            />
          </div>
          <span className="text-sm font-medium text-gray-700">{scenario.conversionRate}%</span>
        </div>
      </td> */}
      <td className="px-6 py-4">
        <p className="text-sm text-gray-700">{scenario.lastUpdated}</p>
      </td>
      <td className="px-6 py-4">
        <div className="relative">
          <button 
            className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
            onClick={() => onMenuClick(scenario.id)}
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
              <div className="py-1">
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-edit mr-3 text-blue-600"></i>
                  編集
                </button>
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-copy mr-3 text-purple-600"></i>
                  複製
                </button>
                <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                  <i className="fas fa-chart-bar mr-3 text-green-600"></i>
                  レポート
                </button>
                {scenario.status === 'active' ? (
                  <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                    <i className="fas fa-pause mr-3 text-yellow-600"></i>
                    一時停止
                  </button>
                ) : (
                  <button className="group flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 w-full text-left">
                    <i className="fas fa-play mr-3 text-green-600"></i>
                    配信開始
                  </button>
                )}
                <button className="group flex items-center px-4 py-2 text-sm text-red-700 hover:bg-red-50 hover:text-red-900 w-full text-left">
                  <i className="fas fa-trash mr-3 text-red-600"></i>
                  削除
                </button>
              </div>
            </div>
          )}
        </div>
      </td>
    </tr>
  )
}

export default StepDeliveryManagement