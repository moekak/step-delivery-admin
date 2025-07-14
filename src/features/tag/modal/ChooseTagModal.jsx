import React from 'react'
import SearchTagModal from '../../inflow/components/infowAction/modal/SearchTagModal'
import InflowTagList from '../../inflow/components/infowAction/modal/InflowTagList'
import { useInflowActionContext } from '../../inflow/context/InflowActionContext'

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

export default ChooseTagModal