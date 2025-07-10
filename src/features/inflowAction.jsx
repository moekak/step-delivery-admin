import React, { useState } from 'react'
import Menu from '../components/ui/Menu'

function InflowActionManager() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('actions')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAction, setNewAction] = useState({
    actionName: '',
    actionCode: '',
    selectedTags: [],
    adCode: '',
    folderId: ''
  })
  const [tagSearchQuery, setTagSearchQuery] = useState('')
  const [showAllTags, setShowAllTags] = useState(false)
  
  const [tags, setTags] = useState([
    { id: 1, name: 'SNS流入', color: '#059669', count: 45, createdAt: '2024-01-15', description: 'SNSからの流入' },
    { id: 2, name: '広告流入', color: '#dc2626', count: 78, createdAt: '2024-01-10', description: 'Web広告からの流入' },
    { id: 3, name: '検索流入', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '検索エンジンからの流入' },
    { id: 4, name: 'メール流入', color: '#2563eb', count: 34, createdAt: '2024-01-05', description: 'メールマガジンからの流入' },
    { id: 5, name: '友達紹介', color: '#7c3aed', count: 56, createdAt: '2024-01-03', description: '友達紹介による流入' },
    // 追加のサンプルタグ（100個以上を想定）
    { id: 6, name: '新規顧客', color: '#059669', count: 234, createdAt: '2024-01-15', description: '初めて購入したお客様' },
    { id: 7, name: 'VIP会員', color: '#dc2626', count: 56, createdAt: '2024-01-10', description: '年間10万円以上購入' },
    { id: 8, name: '休眠顧客', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '3ヶ月以上購入なし' },
    { id: 9, name: 'アクティブユーザー', color: '#2563eb', count: 456, createdAt: '2024-01-05', description: '週1回以上アクセス' },
    { id: 10, name: 'キャンペーン参加者', color: '#7c3aed', count: 89, createdAt: '2024-01-03', description: '最新キャンペーンに参加' },
    { id: 11, name: '20代ユーザー', color: '#ea580c', count: 167, createdAt: '2024-01-12', description: '20歳から29歳のユーザー' },
    { id: 12, name: '30代ユーザー', color: '#ea580c', count: 203, createdAt: '2024-01-12', description: '30歳から39歳のユーザー' },
    { id: 13, name: '40代ユーザー', color: '#ea580c', count: 145, createdAt: '2024-01-12', description: '40歳から49歳のユーザー' },
    { id: 14, name: '関東エリア', color: '#059669', count: 334, createdAt: '2024-01-11', description: '関東地方在住のユーザー' },
    { id: 15, name: '関西エリア', color: '#059669', count: 267, createdAt: '2024-01-11', description: '関西地方在住のユーザー' },
    { id: 16, name: 'モバイルユーザー', color: '#2563eb', count: 567, createdAt: '2024-01-09', description: 'スマートフォンからのアクセス' },
    { id: 17, name: 'PCユーザー', color: '#2563eb', count: 234, createdAt: '2024-01-09', description: 'パソコンからのアクセス' },
    { id: 18, name: 'リピーター', color: '#7c3aed', count: 345, createdAt: '2024-01-07', description: '複数回購入経験あり' },
    { id: 19, name: '高額購入者', color: '#dc2626', count: 78, createdAt: '2024-01-06', description: '1回の購入額が高いユーザー' },
    { id: 20, name: 'セール利用者', color: '#ea580c', count: 456, createdAt: '2024-01-04', description: 'セール期間中に購入' }
  ])

  const [inflowActions, setInflowActions] = useState([
    { 
      id: 1, 
      actionName: 'Instagram広告キャンペーン', 
      actionCode: 'IG_CAMP_2024_01',
      tags: [1, 2], 
      addedCount: 234,
      createdDate: '2024-01-15',
      status: 'active',
      recentUsers: [
        { name: '田中太郎', addedAt: '2024-01-20 14:30' },
        { name: '山田花子', addedAt: '2024-01-20 12:15' },
        { name: '佐藤次郎', addedAt: '2024-01-19 18:45' }
      ]
    },
    { 
      id: 2, 
      actionName: 'Google検索対策', 
      actionCode: 'GOOGLE_SEO_2024',
      tags: [3], 
      addedCount: 567,
      createdDate: '2024-01-10',
      status: 'active',
      recentUsers: [
        { name: '鈴木美咲', addedAt: '2024-01-20 16:20' },
        { name: '高橋健一', addedAt: '2024-01-20 11:30' }
      ]
    },
    { 
      id: 3, 
      actionName: 'メルマガ特別企画', 
      actionCode: 'EMAIL_SPECIAL_JAN',
      tags: [4], 
      addedCount: 89,
      createdDate: '2024-01-08',
      status: 'paused',
      recentUsers: [
        { name: '伊藤優子', addedAt: '2024-01-19 20:10' },
        { name: '加藤大輔', addedAt: '2024-01-19 15:22' },
        { name: '小林麻衣', addedAt: '2024-01-19 09:15' }
      ]
    },
    { 
      id: 4, 
      actionName: '友達紹介キャンペーン', 
      actionCode: 'FRIEND_REF_2024',
      tags: [5], 
      addedCount: 156,
      createdDate: '2024-01-05',
      status: 'active',
      recentUsers: [
        { name: '渡辺慎也', addedAt: '2024-01-20 13:45' }
      ]
    },
    { 
      id: 5, 
      actionName: 'Twitter投稿企画', 
      actionCode: 'TWITTER_POST_JAN',
      tags: [1], 
      addedCount: 78,
      createdDate: '2024-01-03',
      status: 'completed',
      recentUsers: [
        { name: '中村真理', addedAt: '2024-01-20 10:30' },
        { name: '木村拓也', addedAt: '2024-01-19 22:18' }
      ]
    },
  ])

  // 広告コード選択肢
  const [adCodes] = useState([
    { id: 'google_ads', name: 'Google広告', description: 'Google Ads キャンペーン' },
    { id: 'facebook_ads', name: 'Facebook広告', description: 'Meta広告（Facebook/Instagram）' },
    { id: 'twitter_ads', name: 'Twitter広告', description: 'X（Twitter）プロモーション' },
    { id: 'youtube_ads', name: 'YouTube広告', description: 'YouTube動画広告' },
    { id: 'tiktok_ads', name: 'TikTok広告', description: 'TikTok広告キャンペーン' },
    { id: 'line_ads', name: 'LINE広告', description: 'LINE広告配信' },
    { id: 'yahoo_ads', name: 'Yahoo!広告', description: 'Yahoo!検索・ディスプレイ広告' },
    { id: 'organic_seo', name: 'オーガニック検索', description: 'SEO経由の自然流入' },
    { id: 'email_marketing', name: 'メールマーケティング', description: 'メルマガ・メール配信' },
    { id: 'referral', name: '紹介・口コミ', description: '友達紹介・口コミ経由' },
    { id: 'direct', name: 'ダイレクト', description: '直接アクセス' },
    { id: 'other', name: 'その他', description: 'その他の流入経路' }
  ])

  // フォルダ選択肢
  const [folders] = useState([
    { id: 'campaigns_2024', name: '2024年キャンペーン', color: '#059669' },
    { id: 'seasonal_events', name: '季節イベント', color: '#dc2626' },
    { id: 'product_launch', name: '新商品ローンチ', color: '#2563eb' },
    { id: 'brand_awareness', name: 'ブランド認知', color: '#7c3aed' },
    { id: 'customer_retention', name: '顧客維持', color: '#ea580c' },
    { id: 'lead_generation', name: 'リード獲得', color: '#6b7280' },
    { id: 'sales_promotion', name: 'セールス促進', color: '#059669' },
    { id: 'test_campaigns', name: 'テストキャンペーン', color: '#6b7280' }
  ])
  const [selectedAction, setSelectedAction] = useState(null)
  const [showActionTagModal, setShowActionTagModal] = useState(false)
  const [showUserDetailModal, setShowUserDetailModal] = useState(false)

  const filteredActions = inflowActions.filter(action =>
    action.actionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    action.actionCode.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // タグのフィルタリング機能
  const filteredTagsForSelection = tags.filter(tag =>
    tag.name.toLowerCase().includes(tagSearchQuery.toLowerCase()) ||
    tag.description?.toLowerCase().includes(tagSearchQuery.toLowerCase())
  )

  // タグの表示制御（検索時は全て表示、通常時は10個まで）
  const displayedTags = tagSearchQuery 
    ? filteredTagsForSelection 
    : showAllTags 
      ? filteredTagsForSelection 
      : filteredTagsForSelection.slice(0, 10)

  // ユーザー詳細データ（拡張版）
  const [allUsers] = useState([
    { id: 1, name: '田中太郎', email: 'tanaka@example.com', addedAt: '2024-01-20 14:30', actionId: 1 },
    { id: 2, name: '山田花子', email: 'yamada@example.com', addedAt: '2024-01-20 12:15', actionId: 1 },
    { id: 3, name: '佐藤次郎', email: 'sato@example.com', addedAt: '2024-01-19 18:45', actionId: 1 },
    { id: 4, name: '鈴木美咲', email: 'suzuki@example.com', addedAt: '2024-01-20 16:20', actionId: 2 },
    { id: 5, name: '高橋健一', email: 'takahashi@example.com', addedAt: '2024-01-20 11:30', actionId: 2 },
    { id: 6, name: '伊藤優子', email: 'ito@example.com', addedAt: '2024-01-19 20:10', actionId: 3 },
    { id: 7, name: '加藤大輔', email: 'kato@example.com', addedAt: '2024-01-19 15:22', actionId: 3 },
    { id: 8, name: '小林麻衣', email: 'kobayashi@example.com', addedAt: '2024-01-19 09:15', actionId: 3 },
    { id: 9, name: '渡辺慎也', email: 'watanabe@example.com', addedAt: '2024-01-20 13:45', actionId: 4 },
    { id: 10, name: '中村真理', email: 'nakamura@example.com', addedAt: '2024-01-20 10:30', actionId: 5 },
    { id: 11, name: '木村拓也', email: 'kimura@example.com', addedAt: '2024-01-19 22:18', actionId: 5 },
  ])

  return (
    <div className="flex h-screen bg-gray-50">
      {/* スライドメニュー */}
      <Menu />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">流入アクション管理</h1>
                <p className="text-sm text-gray-500 mt-1">各流入経路のアクションを管理し、ユーザーの追加状況を確認</p>
              </div>
              {activeTab === 'actions' && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
                >
                  <i className="fas fa-plus mr-2"></i>
                  新規アクション作成
                </button>
              )}
            </div>
          </div>
          
          {/* タブ */}
          <div className="px-6">
            <div className="flex space-x-8 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('actions')}
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'actions' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                アクション一覧
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'analytics' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                流入分析
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'users' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                追加ユーザー管理
              </button>
            </div>
          </div>
        </div>

        {/* メインコンテンツ */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 py-6">
            {/* 検索バー */}
            <div className="mb-6">
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder={activeTab === 'actions' ? "アクション名またはコードで検索..." : "ユーザーまたはアクションで検索..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                />
              </div>
            </div>

            {/* アクション一覧タブ */}
            {activeTab === 'actions' && (
              <>
                {/* 統計情報 */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">総アクション数</p>
                        <p className="text-2xl font-semibold text-gray-900 mt-1">{inflowActions.length}</p>
                      </div>
                      <i className="fas fa-bolt text-gray-400 text-xl"></i>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">総追加ユーザー</p>
                        <p className="text-2xl font-semibold text-gray-900 mt-1">
                          {inflowActions.reduce((sum, action) => sum + action.addedCount, 0)}
                        </p>
                      </div>
                      <i className="fas fa-users text-gray-400 text-xl"></i>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">アクティブアクション</p>
                        <p className="text-2xl font-semibold text-gray-900 mt-1">
                          {inflowActions.filter(a => a.status === 'active').length}
                        </p>
                      </div>
                      <i className="fas fa-play-circle text-green-400 text-xl"></i>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">平均追加数/アクション</p>
                        <p className="text-2xl font-semibold text-gray-900 mt-1">
                          {inflowActions.length > 0 ? 
                            Math.round(inflowActions.reduce((sum, action) => sum + action.addedCount, 0) / inflowActions.length) 
                            : 0}
                        </p>
                      </div>
                      <i className="fas fa-chart-line text-gray-400 text-xl"></i>
                    </div>
                  </div>
                </div>

                {/* アクションテーブル */}
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <table className="min-w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">アクション名</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ステータス</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">タグ</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">追加人数</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">最近の追加ユーザー</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">作成日</th>
                        <th className="relative px-6 py-3"><span className="sr-only">アクション</span></th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredActions.map(action => (
                        <tr key={action.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <i className="fas fa-bolt text-blue-600"></i>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{action.actionName}</div>
                                <div className="text-xs text-gray-500">{action.actionCode}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              action.status === 'active' ? 'bg-green-100 text-green-800' :
                              action.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {action.status === 'active' ? 'アクティブ' :
                               action.status === 'paused' ? '一時停止' : '完了'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {action.tags.map(tagId => {
                                const tag = tags.find(t => t.id === tagId)
                                return tag ? (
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
                                ) : null
                              })}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{action.addedCount}人</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              {action.recentUsers.slice(0, 2).map((user, index) => (
                                <div key={index} className="text-xs text-gray-600">
                                  <span className="font-medium">{user.name}</span>
                                  <span className="text-gray-400 ml-1">({user.addedAt})</span>
                                </div>
                              ))}
                              {action.recentUsers.length > 2 && (
                                <button
                                  onClick={() => {
                                    setSelectedAction(action)
                                    setShowUserDetailModal(true)
                                  }}
                                  className="text-xs text-blue-600 hover:text-blue-800"
                                >
                                  他{action.recentUsers.length - 2}人を表示
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {action.createdDate}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button
                              onClick={() => {
                                setSelectedAction(action)
                                setShowActionTagModal(true)
                              }}
                              className="text-blue-600 hover:text-blue-800 mr-4"
                            >
                              編集
                            </button>
                            <button
                              onClick={() => {
                                setSelectedAction(action)
                                setShowUserDetailModal(true)
                              }}
                              className="text-green-600 hover:text-green-800"
                            >
                              詳細
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* 流入分析タブ */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">流入経路別分析</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tags.map(tag => {
                      const tagActions = inflowActions.filter(action => action.tags.includes(tag.id))
                      const totalUsers = tagActions.reduce((sum, action) => sum + action.addedCount, 0)
                      return (
                        <div key={tag.id} className="p-4 border rounded-lg">
                          <div className="flex items-center mb-2">
                            <div 
                              className="w-4 h-4 rounded-full mr-2"
                              style={{ backgroundColor: tag.color }}
                            />
                            <span className="font-medium">{tag.name}</span>
                          </div>
                          <div className="text-2xl font-semibold text-gray-900">{totalUsers}人</div>
                          <div className="text-sm text-gray-500">{tagActions.length}アクション</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 追加ユーザー管理タブ */}
            {activeTab === 'users' && (
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ユーザー</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">流入アクション</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">追加日時</th>
                      <th className="relative px-6 py-3"><span className="sr-only">アクション</span></th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {allUsers.map(user => {
                      const action = inflowActions.find(a => a.id === user.actionId)
                      return (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-sm font-medium text-gray-600">
                                  {user.name.charAt(0)}
                                </span>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                <div className="text-sm text-gray-500">{user.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {action && (
                              <div>
                                <div className="text-sm font-medium text-gray-900">{action.actionName}</div>
                                <div className="text-xs text-gray-500">{action.actionCode}</div>
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.addedAt}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button className="text-blue-600 hover:text-blue-800">
                              詳細
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ユーザー詳細モーダル */}
      {showUserDetailModal && selectedAction && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-96 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedAction.actionName} - 追加ユーザー一覧
              </h3>
              <button
                onClick={() => setShowUserDetailModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="space-y-3">
              {allUsers.filter(user => user.actionId === selectedAction.id).map(user => (
                <div key={user.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </div>
                  <div className="text-sm text-gray-500">{user.addedAt}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <button
                onClick={() => setShowUserDetailModal(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}

      {/* タグ編集モーダル */}
      {showActionTagModal && selectedAction && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">アクション編集</h3>
              <button
                onClick={() => setShowActionTagModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <p className="text-gray-600 mb-4">
              {selectedAction.actionName} のタグを編集します。
            </p>
            <div className="space-y-2">
              {tags.map(tag => (
                <label key={tag.id} className="flex items-center">
                  <input
                    type="checkbox"
                    defaultChecked={selectedAction.tags.includes(tag.id)}
                    className="mr-2"
                  />
                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: `${tag.color}20`,
                      color: tag.color
                    }}
                  >
                    {tag.name}
                  </span>
                </label>
              ))}
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowActionTagModal(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                キャンセル
              </button>
              <button
                onClick={() => setShowActionTagModal(false)}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}

      {/* アクション作成モーダル */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium text-gray-900">新規アクション作成</h3>
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  setNewAction({
                    actionName: '',
                    actionCode: '',
                    selectedTags: [],
                    adCode: '',
                    folderId: ''
                  })
                  setTagSearchQuery('')
                  setShowAllTags(false)
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="space-y-6">
              {/* 基本情報 */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900 border-b border-gray-200 pb-2 text-left">基本情報</h4>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 text-left">アクション名 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    value={newAction.actionName}
                    onChange={(e) => setNewAction({...newAction, actionName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                    placeholder="例: 春のキャンペーン2024"
                  />
                </div>
              
              </div>

              {/* タグ選択 */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900 border-b border-gray-200 pb-2">タグ選択</h4>
                
                {/* 選択済みタグ表示 */}
                {newAction.selectedTags.length > 0 && (
                  <div className="p-3 bg-blue-50 rounded-md">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        選択済みタグ ({newAction.selectedTags.length}個)
                      </span>
                      <button
                        type="button"
                        onClick={() => setNewAction({...newAction, selectedTags: []})}
                        className="text-xs text-red-600 hover:text-red-800"
                      >
                        全て削除
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {newAction.selectedTags.map(tagId => {
                        const tag = tags.find(t => t.id === tagId)
                        return tag ? (
                          <div
                            key={tag.id}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white border"
                            style={{ borderColor: tag.color, color: tag.color }}
                          >
                            <div 
                              className="w-2 h-2 rounded-full mr-1"
                              style={{ backgroundColor: tag.color }}
                            />
                            {tag.name}
                            <button
                              type="button"
                              onClick={() => {
                                const newTags = newAction.selectedTags.filter(t => t !== tag.id)
                                setNewAction({...newAction, selectedTags: newTags})
                              }}
                              className="ml-1 text-gray-400 hover:text-gray-600"
                            >
                              ×
                            </button>
                          </div>
                        ) : null
                      })}
                    </div>
                  </div>
                )}

                {/* タグ検索 */}
                <div className="relative">
                  <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="text"
                    placeholder="タグを検索..."
                    value={tagSearchQuery}
                    onChange={(e) => setTagSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
                  />
                  {tagSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setTagSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  )}
                </div>

                {/* 検索結果表示 */}
                {tagSearchQuery && (
                  <div className="text-sm text-gray-600">
                    {filteredTagsForSelection.length}件のタグが見つかりました
                  </div>
                )}

                {/* タグ一覧 */}
                <div className="max-h-60 overflow-y-auto border border-gray-200 rounded-md">
                  {displayedTags.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                      {displayedTags.map(tag => (
                        <label
                          key={tag.id}
                          className="flex items-center p-3 hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={newAction.selectedTags.includes(tag.id)}
                            onChange={(e) => {
                              const newTags = e.target.checked
                                ? [...newAction.selectedTags, tag.id]
                                : newAction.selectedTags.filter(t => t !== tag.id)
                              setNewAction({...newAction, selectedTags: newTags})
                            }}
                            className="h-4 w-4 text-primary rounded focus:ring-primary"
                          />
                          <div className="ml-3 flex-1">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div 
                                  className="w-3 h-3 rounded-full mr-2"
                                  style={{ backgroundColor: tag.color }}
                                />
                                <span className="text-sm font-medium text-gray-900">{tag.name}</span>
                              </div>
                              <span className="text-xs text-gray-400">{tag.count}人</span>
                            </div>
                            {tag.description && (
                              <p className="text-xs text-gray-500 mt-1">{tag.description}</p>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                      {tagSearchQuery ? '検索条件に一致するタグが見つかりません' : 'タグがありません'}
                    </div>
                  )}
                </div>

                {/* もっと見る/折りたたむボタン */}
                {!tagSearchQuery && filteredTagsForSelection.length > 10 && (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setShowAllTags(!showAllTags)}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      {showAllTags 
                        ? `折りたたむ` 
                        : `他${filteredTagsForSelection.length - 10}個のタグを表示`
                      }
                    </button>
                  </div>
                )}

                {/* 選択操作ボタン */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const allVisibleTagIds = displayedTags.map(tag => tag.id)
                      const newTags = [...new Set([...newAction.selectedTags, ...allVisibleTagIds])]
                      setNewAction({...newAction, selectedTags: newTags})
                    }}
                    className="text-xs text-blue-600 hover:text-blue-800 px-2 py-1 border border-blue-200 rounded"
                  >
                    表示中を全選択
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const visibleTagIds = displayedTags.map(tag => tag.id)
                      const newTags = newAction.selectedTags.filter(tagId => !visibleTagIds.includes(tagId))
                      setNewAction({...newAction, selectedTags: newTags})
                    }}
                    className="text-xs text-gray-600 hover:text-gray-800 px-2 py-1 border border-gray-200 rounded"
                  >
                    表示中を全解除
                  </button>
                </div>
              </div>

              {/* 広告コード選択 */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900 border-b border-gray-200 pb-2">流入経路</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    広告コード/流入経路 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={newAction.adCode}
                    onChange={(e) => setNewAction({...newAction, adCode: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="">流入経路を選択してください</option>
                    {adCodes.map(code => (
                      <option key={code.id} value={code.id}>
                        {code.name} - {code.description}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* フォルダ選択 */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900 border-b border-gray-200 pb-2">フォルダ分別</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    フォルダ選択
                  </label>
                  <select
                    value={newAction.folderId}
                    onChange={(e) => setNewAction({...newAction, folderId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  >
                    <option value="">フォルダを選択してください（任意）</option>
                    {folders.map(folder => (
                      <option key={folder.id} value={folder.id}>
                        {folder.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* 選択中のフォルダ表示 */}
                {newAction.folderId && (
                  <div className="mt-3">
                    {(() => {
                      const selectedFolder = folders.find(f => f.id === newAction.folderId)
                      return selectedFolder ? (
                        <div className="flex items-center p-3 bg-gray-50 rounded-md">
                          <div 
                            className="w-4 h-4 rounded-full mr-3"
                            style={{ backgroundColor: selectedFolder.color }}
                          />
                          <span className="text-sm font-medium text-gray-900">{selectedFolder.name}</span>
                        </div>
                      ) : null
                    })()}
                  </div>
                )}
              </div>

              {/* プレビュー */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900 border-b border-gray-200 pb-2">プレビュー</h4>
                <div className="p-4 bg-gray-50 rounded-md">
                  <div className="flex items-center mb-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                      <i className="fas fa-bolt text-blue-600"></i>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {newAction.actionName || 'アクション名'}
                      </div>
                      <div className="text-xs text-gray-500">
                        {newAction.actionCode || 'ACTION_CODE'}
                      </div>
                    </div>
                  </div>
                  
                  {/* 選択したタグ表示 */}
                  {newAction.selectedTags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {newAction.selectedTags.map(tagId => {
                        const tag = tags.find(t => t.id === tagId)
                        return tag ? (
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
                        ) : null
                      })}
                    </div>
                  )}
                  
                  {/* 流入経路表示 */}
                  {newAction.adCode && (
                    <div className="text-xs text-gray-600 mb-1">
                      流入経路: {adCodes.find(code => code.id === newAction.adCode)?.name}
                    </div>
                  )}
                  
                  {/* フォルダ表示 */}
                  {newAction.folderId && (
                    <div className="text-xs text-gray-600">
                      フォルダ: {folders.find(folder => folder.id === newAction.folderId)?.name}
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  setNewAction({
                    actionName: '',
                    actionCode: '',
                    selectedTags: [],
                    adCode: '',
                    folderId: ''
                  })
                }}
                className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={() => {
                  // アクション作成のロジックをここに実装
                  console.log('新規アクション作成:', newAction)
                  setShowCreateModal(false)
                  setNewAction({
                    actionName: '',
                    actionCode: '',
                    selectedTags: [],
                    adCode: '',
                    folderId: ''
                  })
                  setTagSearchQuery('')
                  setShowAllTags(false)
                }}
                disabled={!newAction.actionName || !newAction.actionCode || !newAction.adCode}
                className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                作成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default InflowActionManager