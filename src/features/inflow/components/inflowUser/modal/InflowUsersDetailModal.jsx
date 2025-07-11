import React, { useMemo } from 'react'
import { useInflowActionContext } from '../../../context/InflowActionContext'

function InflowUsersDetailModal() {
  const { selectedAction, setShowUserDetailModal, allUsers } = useInflowActionContext()
  
  // 日付を日本語形式に変換する関数
  const formatDateToJapanese = (dateStr) => {
    const date = new Date(dateStr)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${year}年${month}月${day}日`
  }

  // 日別データを集計
  const dailyStats = useMemo(() => {
    const stats = {}
    
    // 該当アクションのユーザーをフィルタリング
    const actionUsers = allUsers.filter(user => user.actionId === selectedAction.id)
    
    // 各ユーザーの日付ごとに集計
    actionUsers.forEach(user => {
      // addedAtを日付形式に変換（YYYY-MM-DD形式を想定）
      const date = user.addedAt.split(' ')[0] // "2024-01-01 12:34:56" → "2024-01-01"
      
      if (!stats[date]) {
        stats[date] = {
          date: date,
          displayDate: formatDateToJapanese(date),
          pageViews: 0,
          newFriends: 0
        }
      }
      
      // ページビュー数と新規友達追加数をカウント
      // ※実際のデータ構造に応じて調整が必要
      stats[date].pageViews += user.pageView || 1
      stats[date].newFriends += 1
    })
    
    // 日付順にソート（新しい順）
    return Object.values(stats).sort((a, b) => b.date.localeCompare(a.date))
  }, [allUsers, selectedAction.id])
  
  // 合計値を計算
  const totals = useMemo(() => {
    return dailyStats.reduce((acc, day) => ({
      pageViews: acc.pageViews + day.pageViews,
      newFriends: acc.newFriends + day.newFriends
    }), { pageViews: 0, newFriends: 0 })
  }, [dailyStats])

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-medium text-gray-900">
            {selectedAction.actionName} - 日別統計
          </h3>
          <button 
            onClick={() => setShowUserDetailModal(false)} 
            className="text-gray-400 hover:text-gray-600"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        
        {/* 合計表示 */}
        <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-blue-50 rounded-lg">
          <div className="text-center">
            <div className="text-sm text-gray-600">総ページビュー数</div>
            <div className="text-2xl font-bold text-blue-600">{totals.pageViews.toLocaleString()}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600">総友達追加数</div>
            <div className="text-2xl font-bold text-green-600">{totals.newFriends.toLocaleString()}</div>
          </div>
        </div>
        
        {/* 日別データテーブル */}
        <div className="overflow-y-auto max-h-96">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-blue-500 to-blue-600 sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider text-center">
                  年月日
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-white uppercase tracking-wider">
                  友達追加ぺージ表示回数
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-white uppercase tracking-wider">
                  新規友達追加
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dailyStats.length > 0 ? (
                dailyStats.map((day, index) => (
                  <tr key={day.date} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-left">
                      {day.displayDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {day.pageViews.toLocaleString()}回
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {day.newFriends.toLocaleString()}人
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                    データがありません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="mt-6 text-center">
          <button 
            onClick={() => setShowUserDetailModal(false)} 
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  )
}

export default InflowUsersDetailModal