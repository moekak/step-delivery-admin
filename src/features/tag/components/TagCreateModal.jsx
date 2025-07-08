import React, { useState } from 'react'

function TagCreateModal() {
      const [newTag, setNewTag] = useState({ name: '', color: '#059669', description: '' })
        // タグの作成
  const handleCreateTag = () => {
    if (!newTag.name.trim()) return

    const tag = {
      id: Date.now(),
      name: newTag.name,
      color: newTag.color,
      description: newTag.description,
      count: 0,
      createdAt: new Date().toISOString().split('T')[0]
    }

    setTags([tag, ...tags])
    setNewTag({ name: '', color: '#059669', description: '' })
    setShowCreateModal(false)
  }
    const colorOptions = [
    '#059669', // 緑 - 成功・新規
    '#2563eb', // 青 - 情報・標準
    '#dc2626', // 赤 - 重要・警告
    '#7c3aed', // 紫 - 特別
    '#ea580c', // オレンジ - 注意
    '#6b7280', // グレー - 無効・休眠
  ]

    const [tags, setTags] = useState([
      { id: 1, name: '新規顧客', color: '#059669', count: 234, createdAt: '2024-01-15', description: '初めて購入したお客様' },
      { id: 2, name: 'VIP会員', color: '#dc2626', count: 56, createdAt: '2024-01-10', description: '年間10万円以上購入' },
      { id: 3, name: '休眠顧客', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '3ヶ月以上購入なし' },
      { id: 4, name: 'アクティブユーザー', color: '#2563eb', count: 456, createdAt: '2024-01-05', description: '週1回以上アクセス' },
      { id: 5, name: 'キャンペーン参加者', color: '#7c3aed', count: 89, createdAt: '2024-01-03', description: '最新キャンペーンに参加' },
    ])
  

      return (
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">新規タグ作成</h3>
                        
                        <div className="space-y-4">
                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                          タグ名 <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                          type="text"
                                          value={newTag.name}
                                          onChange={(e) => setNewTag({ ...newTag, name: e.target.value })}
                                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          placeholder="例: 新規顧客"
                                    />
                              </div>

                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                          カラー
                                    </label>
                                    <div className="flex gap-2"> 
                                          {colorOptions.map(color => (
                                                <button key={color} onClick={() => setNewTag({ ...newTag, color })} className={`w-8 h-8 rounded-md border-2 transition-all ${newTag.color === color 
                                                      ? 'border-gray-900 scale-110' 
                                                      : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                                      style={{ backgroundColor: color }}
                                                />
                                          ))}
                                    </div>
                              </div>

                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1"> 説明</label>
                                    <textarea
                                          value={newTag.description}
                                          onChange={(e) => setNewTag({ ...newTag, description: e.target.value })}
                                          rows={3}
                                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                          placeholder="タグの説明を入力..."
                                    />
                              </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                              <button onClick={handleCreateTag} disabled={!newTag.name.trim()} className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed">
                                    作成
                              </button>
                              <button className="flex-1 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                                    onClick={() => {
                                          setShowCreateModal(false)
                                          setNewTag({ name: '', color: '#059669', description: '' })
                                    }}
                              >
                                    キャンセル
                              </button>
                        </div>
                  </div>
            </div>
      )
}

export default TagCreateModal