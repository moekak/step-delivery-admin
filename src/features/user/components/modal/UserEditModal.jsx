import React, { useState } from 'react'

// ダミーのChooseTagModalコンポーネント
function ChooseTagModal({ isOpen, onClose }) {
  const dummyTags = [
    { id: 1, name: 'VIP', color: '#7c3aed', count: 234 },
    { id: 2, name: '優良顧客', color: '#2563eb', count: 156 },
    { id: 3, name: '新規顧客', color: '#059669', count: 89 },
    { id: 4, name: 'リピーター', color: '#ea580c', count: 201 },
    { id: 5, name: '休眠顧客', color: '#6b7280', count: 45 },
    { id: 6, name: '東京', color: '#06b6d4', count: 123 },
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[80vh] overflow-hidden shadow-xl">
        {/* ヘッダー */}
        <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
          <h3 className="text-lg font-semibold">タグを選択</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times text-lg"></i>
          </button>
        </div>

        {/* コンテンツ */}
        <div className="p-4">
          {/* 検索 */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="タグを検索..."
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <i className="fas fa-search absolute right-3 top-2.5 text-gray-400"></i>
          </div>

          {/* 選択済みタグ */}
          <div className="mb-4 p-3 bg-blue-50 rounded-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">選択済みタグ (3個)</span>
              <button className="text-xs text-red-600 hover:text-red-800">全て削除</button>
            </div>
            <div className="flex flex-wrap gap-1">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white border" style={{ borderColor: '#7c3aed', color: '#7c3aed' }}>
                <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: '#7c3aed' }}/>
                VIP
                <button className="ml-1 text-gray-400 hover:text-gray-600">×</button>
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white border" style={{ borderColor: '#059669', color: '#059669' }}>
                <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: '#059669' }}/>
                新規顧客
                <button className="ml-1 text-gray-400 hover:text-gray-600">×</button>
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white border" style={{ borderColor: '#06b6d4', color: '#06b6d4' }}>
                <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: '#06b6d4' }}/>
                東京
                <button className="ml-1 text-gray-400 hover:text-gray-600">×</button>
              </span>
            </div>
          </div>

          {/* タグリスト */}
          <div className="max-h-[40vh] overflow-y-auto border border-gray-200 rounded-md p-2">
            <div className="space-y-1">
              {dummyTags.map(tag => (
                <label key={tag.id} className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input type="checkbox" className="mr-3" defaultChecked={[1, 3, 6].includes(tag.id)} />
                  <div className="flex items-center flex-1">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: tag.color }} />
                    <span className="text-sm">{tag.name}</span>
                  </div>
                  <span className="text-xs text-gray-500">{tag.count}人</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* フッター */}
        <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors"
          >
            キャンセル
          </button>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            選択を確定
          </button>
        </div>
      </div>
    </div>
  )
}

// ユーザー編集モーダル
function UserEditModal({ user }) {
  const [showTagModal, setShowTagModal] = useState(false)
  const [editedUser, setEditedUser] = useState({
    name: user?.name || '山田花子',
    lineId: user?.lineId || '@yamada_hanako',
    email: user?.email || 'yamada.hanako@example.com',
    phone: user?.phone || '090-8765-4321',
    status: user?.status || 'active',
    notes: user?.notes || '定期的に新商品の情報を希望。月1回のフォローアップを実施中。前回購入商品：スキンケアセット（2024年2月）',
    selectedTags: user?.tags || [
      { id: 1, name: 'VIP', backgroundColor: '#7c3aed' },
      { id: 3, name: '新規顧客', backgroundColor: '#059669' },
      { id: 5, name: '東京', backgroundColor: '#06b6d4' }
    ]
  })

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-xl">
          {/* ヘッダー */}
          <div className="p-4 border-b flex items-center justify-between bg-gray-50">
            <h2 className="text-lg font-semibold">ユーザー情報を編集</h2>
            <button className="text-gray-400 hover:text-gray-600">
              <i className="fas fa-times text-lg"></i>
            </button>
          </div>

          {/* コンテンツ */}
          <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 140px)' }}>
            {/* 基本情報 */}
            <div className="mb-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                    名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editedUser.name}
                    onChange={(e) => setEditedUser({...editedUser, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="例: 田中太郎"
                  />
                </div>
              </div>
            </div>

            {/* タグセクション */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">タグ</h3>
              <div 
                onClick={() => setShowTagModal(true)}
                className="p-4 border border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer"
              >
                {editedUser.selectedTags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {editedUser.selectedTags.map((tag) => (
                      <span 
                        key={tag.id} 
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100"
                      >
                        <div 
                          className="w-2.5 h-2.5 rounded-full mr-2"
                          style={{ backgroundColor: tag.backgroundColor }}
                        />
                        {tag.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">クリックしてタグを選択</p>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-1">タグをクリックして編集</p>
            </div>

            {/* メモ */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2 text-left">メモ</h3>
              <textarea
                value={editedUser.notes}
                onChange={(e) => setEditedUser({...editedUser, notes: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                rows="4"
                placeholder="ユーザーに関するメモを入力..."
              />
            </div>
          </div>

          {/* フッター */}
          <div className="p-4 border-t bg-gray-50 flex justify-end gap-3">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition-colors">
              キャンセル
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              保存
            </button>
          </div>
        </div>
      </div>

      {/* タグ選択モーダル */}
      <ChooseTagModal 
        isOpen={showTagModal}
        onClose={() => setShowTagModal(false)}
      />
    </>
  )
}

// デモ用のアプリ
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <UserEditModal user={null} />
    </div>
  )
}