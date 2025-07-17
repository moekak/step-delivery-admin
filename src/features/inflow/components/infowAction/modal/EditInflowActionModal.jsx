import { useState } from "react"
import CreateBasicInformationModal from "./CreateBasicInformationModal"
import ChooseTagModal from "../../../../tag/components/modal/ChooseTagModal"

function EditInflowActionModal() {
  const [showTagModal, setShowTagModal] = useState(false)
  const [newAction, setNewAction] = useState({
    actionName: '',
    actionCode: '',
    selectedTags: [
      { id: 1, name: 'VIP', color: '#7c3aed' },
      { id: 3, name: '新規顧客', color: '#059669' }
    ],
    adCode: '',
    folderId: '',
    status: ''
  })

  // ダミーデータ
  const adCodes = [
    { id: 1, name: 'FB001', description: 'Facebook広告' },
    { id: 2, name: 'IG001', description: 'Instagram広告' },
    { id: 3, name: 'TW001', description: 'Twitter広告' },
    { id: 4, name: 'GL001', description: 'Google広告' }
  ]

  const folders = [
    { id: 1, name: '2024年春キャンペーン', color: '#7c3aed' },
    { id: 2, name: 'SNS広告', color: '#2563eb' },
    { id: 3, name: 'リターゲティング', color: '#059669' }
  ]

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-gray-900">アクション編集</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <i className="fas fa-times"></i>
            </button>
          </div>
    
          <div className="space-y-6">
            {/* 基本情報 */}
            <CreateBasicInformationModal/>
            
            {/* タグセクション */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700 text-left">
                タグ選択 <span className="text-red-500">*</span>
              </label>
              <div 
                onClick={() => setShowTagModal(true)}
                className="p-4 border border-gray-300 rounded-md hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer"
              >
                {newAction.selectedTags.length > 0 ? (
                  <div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {newAction.selectedTags.map((tag) => (
                        <span 
                          key={tag.id} 
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100"
                        >
                          <div 
                            className="w-2.5 h-2.5 rounded-full mr-2"
                            style={{ backgroundColor: tag.color }}
                          />
                          {tag.name}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500">クリックして編集</p>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">クリックしてタグを選択してください</p>
                )}
              </div>
            </div>

            {/* 広告コード選択 */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                  広告コード/流入経路 <span className="text-red-500">*</span>
                </label>
                <select
                  value={newAction.adCode}
                  onChange={(e) => setNewAction({...newAction, adCode: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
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

            {/* ステータス */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                  ステータス<span className="text-red-500">*</span>
                </label>
                <select
                  value={newAction.status}
                  onChange={(e) => setNewAction({...newAction, status: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="">ステータスを選択してください</option>
                  <option value="active">アクティブ</option>
                  <option value="paused">一時停止</option>
                  <option value="completed">完了</option>
                </select>
              </div>
            </div>

            {/* フォルダ選択 */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 text-left">フォルダ選択</label>
                <select
                  value={newAction.folderId}
                  onChange={(e) => setNewAction({...newAction, folderId: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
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
                    const selectedFolder = folders.find(f => f.id === parseInt(newAction.folderId))
                    return selectedFolder ? (
                      <div className="flex items-center p-3 bg-gray-50 rounded-md">
                        <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: selectedFolder.color }}/>
                        <span className="text-sm font-medium text-gray-900">{selectedFolder.name}</span>
                      </div>
                    ) : null
                  })()}
                </div>
              )}
            </div>
          </div>
          
          <div className="mt-8 flex justify-end space-x-3">
            <button className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors">
              キャンセル
            </button>
            <button 
              disabled={!newAction.actionName || !newAction.actionCode || !newAction.adCode || !newAction.status || newAction.selectedTags.length === 0} 
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              作成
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

export default EditInflowActionModal