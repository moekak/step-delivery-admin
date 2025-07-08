import React, { useState } from 'react'
import Menu from '../../../components/ui/Menu'

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedPeriod, setSelectedPeriod] = useState('7days')

  // 統計データ（より詳細な情報を追加）
  const stats = [
    { 
      icon: 'fa-users', 
      title: '総友だち数', 
      value: '12,345', 
      change: 12.5, 
      trend: [8200, 8800, 9500, 10200, 11000, 11800, 12345],
      detail: '先月: 10,987人'
    },
    { 
      icon: 'fa-paper-plane', 
      title: '今月の配信数', 
      value: '456', 
      change: -5.2, 
      trend: [520, 510, 485, 470, 465, 460, 456],
      detail: '1日平均: 15.2通'
    },
    { 
      icon: 'fa-envelope-open', 
      title: '開封率', 
      value: '68.5%', 
      change: 3.8, 
      trend: [62, 63, 65, 66, 67, 68, 68.5],
      detail: '業界平均: 45.2%'
    },
    { 
      icon: 'fa-hand-pointer', 
      title: 'クリック率', 
      value: '24.3%', 
      change: 1.2, 
      trend: [22, 22.5, 23, 23.5, 23.8, 24, 24.3],
      detail: '業界平均: 15.8%'
    },
  ]

  // 最近の配信データ（より詳細な情報）
  const recentMessages = [
    { 
      id: 1, 
      title: '【期間限定】特別クーポン配布中！', 
      type: '一斉配信', 
      time: '10分前', 
      status: '配信完了', 
      recipients: 1234,
      opened: 856,
      clicked: 234,
      openRate: 69.4,
      clickRate: 27.3
    },
    { 
      id: 2, 
      title: 'ウェルカムメッセージ', 
      type: 'ステップ配信', 
      time: '1時間前', 
      status: '配信中', 
      recipients: 56,
      opened: 45,
      clicked: 12,
      openRate: 80.4,
      clickRate: 26.7
    },
    { 
      id: 3, 
      title: '新商品のご案内', 
      type: '一斉配信', 
      time: '3時間前', 
      status: '配信完了', 
      recipients: 890,
      opened: 623,
      clicked: 178,
      openRate: 70.0,
      clickRate: 28.6
    },
    { 
      id: 4, 
      title: 'フォローアップメッセージ', 
      type: 'ステップ配信', 
      time: '5時間前', 
      status: '配信完了', 
      recipients: 123,
      opened: 98,
      clicked: 34,
      openRate: 79.7,
      clickRate: 34.7
    },
  ]

  // 日別配信データ
  const dailyData = [
    { day: '月', messages: 45, opens: 68.5, clicks: 24.3 },
    { day: '火', messages: 65, opens: 70.2, clicks: 25.8 },
    { day: '水', messages: 48, opens: 65.8, clicks: 22.1 },
    { day: '木', messages: 72, opens: 71.5, clicks: 26.9 },
    { day: '金', messages: 58, opens: 69.3, clicks: 25.2 },
    { day: '土', messages: 52, opens: 66.7, clicks: 23.5 },
    { day: '日', messages: 61, opens: 67.9, clicks: 24.8 },
  ]

  // 期間選択オプション
  const periodOptions = [
    { value: '7days', label: '過去7日間' },
    { value: '30days', label: '過去30日間' },
    { value: '90days', label: '過去90日間' },
    { value: 'custom', label: 'カスタム期間' },
  ]

  // ミニチャート描画関数
  const renderMiniChart = (data, color) => {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min
    
    return (
      <svg viewBox="0 0 100 30" className="w-20 h-8">
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2"
          points={data.map((value, index) => {
            const x = (index / (data.length - 1)) * 100
            const y = 30 - ((value - min) / range) * 25
            return `${x},${y}`
          }).join(' ')}
        />
      </svg>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* モバイル用オーバーレイ */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}/>
      )}

      {/* サイドバー */}
      <Menu/>
      
      {/* メインコンテンツ */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <header className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600 hover:text-gray-900">
                  <i className="fas fa-bars text-xl"></i>
                </button>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-900">ダッシュボード</h1>
                  <p className="text-sm text-gray-500 mt-1">配信状況とパフォーマンスの概要</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary-600 transition-colors">
                  <i className="fas fa-download mr-2"></i>
                  レポート出力
                </button>
                <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <i className="fas fa-bell text-xl"></i>
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <i className="fas fa-cog text-xl"></i>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* メインコンテンツエリア */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 py-6">
            {/* 期間選択 */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {periodOptions.map(option => (
                  <button
                    key={option.value}
                    onClick={() => setSelectedPeriod(option.value)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      selectedPeriod === option.value
                        ? 'bg-primary text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <div className="text-sm text-gray-500">
                最終更新: {new Date().toLocaleString('ja-JP')}
              </div>
            </div>

            {/* KPI統計カード */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <i className={`fas ${stat.icon} text-lg text-gray-600`}></i>
                    </div>
                    <div className="text-right">
                      {renderMiniChart(stat.trend, stat.change > 0 ? '#10b981' : '#ef4444')}
                    </div>
                  </div>
                  <h3 className="text-sm font-medium text-gray-600">{stat.title}</h3>
                  <div className="mt-2 flex items-baseline justify-between">
                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                    <span className={`text-sm font-medium ${stat.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change > 0 ? '↑' : '↓'} {Math.abs(stat.change)}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{stat.detail}</p>
                </div>
              ))}
            </div>

            {/* 配信パフォーマンス */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* 配信数グラフ */}
              <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">配信パフォーマンス</h3>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <span className="text-gray-600">配信数</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">開封率</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span className="text-gray-600">クリック率</span>
                    </div>
                  </div>
                </div>
                
                <div className="relative h-64">
                  {/* グラフエリア */}
                  <div className="absolute inset-0 flex items-end justify-between">
                    {dailyData.map((data, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full flex items-end justify-center gap-1" style={{ height: '200px' }}>
                          {/* 配信数バー */}
                          <div 
                            className="w-8 bg-primary rounded-t hover:bg-primary-600 transition-colors cursor-pointer relative group"
                            style={{ height: `${(data.messages / 72) * 100}%` }}
                          >
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              {data.messages}通
                            </div>
                          </div>
                        </div>
                        <span className="text-xs text-gray-600">{data.day}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* グリッドライン */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                    {[100, 75, 50, 25, 0].map((value, index) => (
                      <div key={index} className="flex items-center">
                        <span className="text-xs text-gray-400 w-8">{value === 0 ? '0' : value}</span>
                        <div className="flex-1 border-t border-gray-100"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* アクティブ配信 */}
              <div className="bg-white rounded-lg p-6 border border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 mb-4">アクティブな配信</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-blue-900">ステップ配信</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">実行中</span>
                    </div>
                    <p className="text-2xl font-semibold text-blue-900">3</p>
                    <p className="text-xs text-blue-700 mt-1">156人に配信予定</p>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-green-900">本日の配信</span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">予定</span>
                    </div>
                    <p className="text-2xl font-semibold text-green-900">12</p>
                    <p className="text-xs text-green-700 mt-1">2,345人に配信予定</p>
                  </div>
                  
                  <button className="w-full py-2 text-sm text-primary hover:text-primary-700 font-medium">
                    配信スケジュールを見る →
                  </button>
                </div>
              </div>
            </div>

            {/* 最近の配信 */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">最近の配信</h3>
                  <a href="#" className="text-sm text-primary hover:text-primary-700">すべて見る →</a>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        配信内容
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        タイプ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        配信数
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        パフォーマンス
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ステータス
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        配信時刻
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentMessages.map(message => (
                      <tr key={message.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{message.title}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            message.type === 'ステップ配信' 
                              ? 'bg-purple-100 text-purple-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {message.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {message.recipients.toLocaleString()}人
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-4 text-xs">
                            <div>
                              <span className="text-gray-500">開封率:</span>
                              <span className="ml-1 font-medium text-gray-900">{message.openRate}%</span>
                            </div>
                            <div>
                              <span className="text-gray-500">CTR:</span>
                              <span className="ml-1 font-medium text-gray-900">{message.clickRate}%</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            message.status === '配信完了' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {message.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {message.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* クイックアクション */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="bg-white p-4 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
                    <i className="fas fa-paper-plane text-gray-600 group-hover:text-primary transition-colors"></i>
                  </div>
                  <span className="text-sm font-medium text-gray-700">新規配信</span>
                </div>
              </button>
              
              <button className="bg-white p-4 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
                    <i className="fas fa-route text-gray-600 group-hover:text-primary transition-colors"></i>
                  </div>
                  <span className="text-sm font-medium text-gray-700">ステップ作成</span>
                </div>
              </button>
              
              <button className="bg-white p-4 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
                    <i className="fas fa-users text-gray-600 group-hover:text-primary transition-colors"></i>
                  </div>
                  <span className="text-sm font-medium text-gray-700">友だち管理</span>
                </div>
              </button>
              
              <button className="bg-white p-4 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
                    <i className="fas fa-chart-line text-gray-600 group-hover:text-primary transition-colors"></i>
                  </div>
                  <span className="text-sm font-medium text-gray-700">詳細分析</span>
                </div>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard