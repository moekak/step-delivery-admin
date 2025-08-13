import { useState, useEffect } from "react"
import Menu from "../../components/ui/Menu"
import { useNavigate } from "react-router-dom"

// 画像追加モーダル
function ImageModal({ onClose, onSave }) {
  const [imageData, setImageData] = useState({
    url: '',
    alt: '',
    size: 'medium'
  })

  const handleSave = () => {
    if (imageData.url.trim()) {
      onSave(imageData)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center">
            <i className="fas fa-image text-green-600 mr-2"></i>
            画像を追加
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              画像URL <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              value={imageData.url}
              onChange={(e) => setImageData({...imageData, url: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              代替テキスト（説明）
            </label>
            <input
              type="text"
              value={imageData.alt}
              onChange={(e) => setImageData({...imageData, alt: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="画像の説明"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              表示サイズ
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'small', label: '小', description: '幅240px' },
                { value: 'medium', label: '中', description: '幅320px' },
                { value: 'large', label: '大', description: '幅400px' }
              ].map(size => (
                <label
                  key={size.value}
                  className={`p-3 border rounded-lg cursor-pointer text-center transition-all ${
                    imageData.size === size.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    value={size.value}
                    checked={imageData.size === size.value}
                    onChange={(e) => setImageData({...imageData, size: e.target.value})}
                    className="sr-only"
                  />
                  <p className="font-medium">{size.label}</p>
                  <p className="text-xs text-gray-500">{size.description}</p>
                </label>
              ))}
            </div>
          </div>

          {imageData.url && (
            <div className="p-3 bg-gray-50 rounded border">
              <p className="text-xs text-gray-600 mb-2">プレビュー:</p>
              <div className="bg-white p-2 rounded border">
                <div className="w-full h-24 bg-gray-200 rounded flex items-center justify-center">
                  <i className="fas fa-image text-gray-400 text-xl"></i>
                </div>
                <p className="text-xs text-gray-500 mt-1">{imageData.alt || '画像'}</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
            キャンセル
          </button>
          <button 
            onClick={handleSave}
            disabled={!imageData.url.trim()}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            追加
          </button>
        </div>
      </div>
    </div>
  )
}

function UrlModal({ onClose, onSave }) {
  const [urlData, setUrlData] = useState({
    url: '',
    title: '',
    description: ''
  })

  const handleSave = () => {
    if (urlData.url.trim()) {
      onSave(urlData)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center">
            <i className="fas fa-link text-purple-600 mr-2"></i>
            URLを追加
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              value={urlData.url}
              onChange={(e) => setUrlData({...urlData, url: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="https://example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              リンクタイトル
            </label>
            <input
              type="text"
              value={urlData.title}
              onChange={(e) => setUrlData({...urlData, title: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="リンクの説明"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              詳細説明（任意）
            </label>
            <textarea
              value={urlData.description}
              onChange={(e) => setUrlData({...urlData, description: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows={3}
              placeholder="リンクの詳細説明"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              よく使われるURL
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { title: '公式サイト', url: 'https://your-site.com' },
                { title: '商品ページ', url: 'https://your-site.com/products' },
                { title: 'お問い合わせ', url: 'https://your-site.com/contact' },
                { title: 'Instagram', url: 'https://instagram.com/your-account' }
              ].map(preset => (
                <button
                  key={preset.title}
                  onClick={() => setUrlData({
                    ...urlData, 
                    title: preset.title, 
                    url: preset.url
                  })}
                  className="p-2 text-xs border border-gray-200 rounded hover:bg-purple-50 hover:border-purple-300 transition-all"
                >
                  {preset.title}
                </button>
              ))}
            </div>
          </div>

          {urlData.url && (
            <div className="p-3 bg-gray-50 rounded border">
              <p className="text-xs text-gray-600 mb-2">プレビュー:</p>
              <div className="bg-white border border-gray-200 rounded p-2">
                <p className="text-xs font-medium text-purple-600">{urlData.title || 'リンク'}</p>
                {urlData.description && (
                  <p className="text-xs text-gray-500 mt-1">{urlData.description}</p>
                )}
                <p className="text-xs text-gray-400 mt-1">{urlData.url}</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
            キャンセル
          </button>
          <button 
            onClick={handleSave}
            disabled={!urlData.url.trim()}
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            追加
          </button>
        </div>
      </div>
    </div>
  )
} 

// // Menu コンポーネント（ダミー）
// function Menu() {
//   return (
//     <div className="w-64 bg-white border-r border-gray-200 h-full">
//       <div className="p-4">
//         <h2 className="text-lg font-semibold text-gray-900">メニュー</h2>
//       </div>
//     </div>
//   )
// }

// ドラッグ可能なメッセージステップ
function DraggableStep({ step, index, isActive, onClick, onDelete, onDuplicate }) {
  const hasBranches = step.branches && step.branches.length > 0
  const hasMessages = step.messages && step.messages.length > 0
  const totalMessages = hasMessages ? step.messages.length : (step.content ? 1 : 0)

  return (
    <div
      onClick={onClick}
      className={`relative group p-4 border-2 rounded-lg cursor-pointer transition-all ${
        isActive 
          ? 'border-blue-500 bg-blue-50 shadow-lg' 
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
      }`}
    >
      <div className="absolute left-2 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <i className="fas fa-grip-vertical text-gray-400 cursor-move"></i>
      </div>
      
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
              {index + 1}
            </div>
            <div>
              <span className="font-medium text-gray-900">{step.name}</span>
              <div className="flex items-center mt-1 gap-2">
                {hasBranches && (
                  <span className="inline-flex items-center text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                    <i className="fas fa-code-branch mr-1"></i>
                    {step.branches.length}個の分岐フロー
                  </span>
                )}
                {totalMessages > 0 && (
                  <span className="inline-flex items-center text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    <i className="fas fa-comments mr-1"></i>
                    {totalMessages}個のメッセージ
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDuplicate()
              }}
              className="p-1 text-gray-400 hover:text-blue-500 transition-colors"
              title="複製"
            >
              <i className="fas fa-copy text-xs"></i>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
              className="p-1 text-gray-400 hover:text-red-500 transition-colors"
              title="削除"
            >
              <i className="fas fa-trash text-xs"></i>
            </button>
          </div>
        </div>
        
        <div className="text-xs text-gray-500 mb-2">
          {index === 0 ? 'すぐに送信' : `${step.delay.value}${step.delay.unit === 'days' ? '日' : '時間'}後に送信`}
        </div>
        
        <div className="text-sm text-gray-600 line-clamp-2">
          {hasMessages ? 
            `${step.messages.length}個のメッセージを順番に配信` : 
            (step.content || 'メッセージを入力してください')
          }
        </div>
        
        {index > 0 && (
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <i className="fas fa-arrow-down text-gray-300"></i>
          </div>
        )}
      </div>
    </div>
  )
}

// 複数メッセージ管理コンポーネント
function MultiMessageEditor({ messages, onUpdate, availableTags }) {
  const [localMessages, setLocalMessages] = useState(messages || [])
  const [showImageModal, setShowImageModal] = useState(false)
  const [showUrlModal, setShowUrlModal] = useState(false)
  const [editingMessageIndex, setEditingMessageIndex] = useState(null)

  const addMessage = (type = 'text') => {
    const newMessage = {
      id: Date.now(),
      type: type,
      content: type === 'text' ? '' : null,
      url: type === 'image' ? '' : type === 'url' ? '' : null,
      alt: type === 'image' ? '' : null,
      title: type === 'url' ? '' : null,
      description: type === 'url' ? '' : null,
      size: type === 'image' ? 'medium' : null
    }
    setLocalMessages([...localMessages, newMessage])
  }

  const updateMessage = (index, updates) => {
    const newMessages = [...localMessages]
    newMessages[index] = { ...newMessages[index], ...updates }
    setLocalMessages(newMessages)
  }

  const deleteMessage = (index) => {
    if (localMessages.length > 1) {
      setLocalMessages(localMessages.filter((_, i) => i !== index))
    }
  }

  const moveMessage = (index, direction) => {
    if (
      (direction === 'up' && index > 0) ||
      (direction === 'down' && index < localMessages.length - 1)
    ) {
      const newMessages = [...localMessages]
      const targetIndex = direction === 'up' ? index - 1 : index + 1
      ;[newMessages[index], newMessages[targetIndex]] = [newMessages[targetIndex], newMessages[index]]
      setLocalMessages(newMessages)
    }
  }

  const addImageToMessage = (imageData) => {
    if (editingMessageIndex !== null) {
      updateMessage(editingMessageIndex, {
        type: 'image',
        url: imageData.url,
        alt: imageData.alt || '画像',
        size: imageData.size || 'medium'
      })
    }
    setShowImageModal(false)
    setEditingMessageIndex(null)
  }

  const addUrlToMessage = (urlData) => {
    if (editingMessageIndex !== null) {
      updateMessage(editingMessageIndex, {
        type: 'url',
        url: urlData.url,
        title: urlData.title || 'リンク',
        description: urlData.description || ''
      })
    }
    setShowUrlModal(false)
    setEditingMessageIndex(null)
  }

  useEffect(() => {
    onUpdate(localMessages)
  }, [localMessages])

  // 初期メッセージがない場合は1つ追加
  useEffect(() => {
    if (localMessages.length === 0) {
      addMessage('text')
    }
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-lg font-medium text-gray-900">メッセージ設定</h4>
          <p className="text-sm text-gray-500">複数のメッセージを順番に配信できます</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => addMessage('text')}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
          >
            <i className="fas fa-plus mr-1"></i>
            テキスト
          </button>
          <button
            onClick={() => addMessage('image')}
            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
          >
            <i className="fas fa-image mr-1"></i>
            画像
          </button>
          <button
            onClick={() => addMessage('url')}
            className="px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition-colors"
          >
            <i className="fas fa-link mr-1"></i>
            URL
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {localMessages.map((message, index) => (
          <div key={message.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">
                  {index + 1}
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {message.type === 'text' && '📝 テキストメッセージ'}
                  {message.type === 'image' && '🖼️ 画像メッセージ'}
                  {message.type === 'url' && '🔗 URLメッセージ'}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => moveMessage(index, 'up')}
                  disabled={index === 0}
                  className="p-1 text-gray-400 hover:text-blue-500 disabled:opacity-30"
                  title="上に移動"
                >
                  <i className="fas fa-chevron-up text-xs"></i>
                </button>
                <button
                  onClick={() => moveMessage(index, 'down')}
                  disabled={index === localMessages.length - 1}
                  className="p-1 text-gray-400 hover:text-blue-500 disabled:opacity-30"
                  title="下に移動"
                >
                  <i className="fas fa-chevron-down text-xs"></i>
                </button>
                <button
                  onClick={() => deleteMessage(index)}
                  disabled={localMessages.length === 1}
                  className="p-1 text-gray-400 hover:text-red-500 disabled:opacity-30"
                  title="削除"
                >
                  <i className="fas fa-trash text-xs"></i>
                </button>
              </div>
            </div>

            {message.type === 'text' && (
              <div>
                <textarea
                  value={message.content || ''}
                  onChange={(e) => updateMessage(index, { content: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="メッセージを入力..."
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-500">
                    {message.content ? message.content.length : 0}/500文字
                  </span>
                  <button
                    onClick={() => updateMessage(index, { 
                      content: (message.content || '') + '{name}' 
                    })}
                    className="text-xs text-blue-600 hover:text-blue-700"
                  >
                    <i className="fas fa-user mr-1"></i>
                    名前を挿入
                  </button>
                </div>
              </div>
            )}

            {message.type === 'image' && (
              <div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      画像URL <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={message.url || ''}
                        onChange={(e) => updateMessage(index, { url: e.target.value })}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                        placeholder="https://example.com/image.jpg"
                      />
                      <button
                        onClick={() => {
                          setEditingMessageIndex(index)
                          setShowImageModal(true)
                        }}
                        className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        詳細設定
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      代替テキスト
                    </label>
                    <input
                      type="text"
                      value={message.alt || ''}
                      onChange={(e) => updateMessage(index, { alt: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="画像の説明"
                    />
                  </div>
                </div>
              </div>
            )}

            {message.type === 'url' && (
              <div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={message.url || ''}
                        onChange={(e) => updateMessage(index, { url: e.target.value })}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="https://example.com"
                      />
                      <button
                        onClick={() => {
                          setEditingMessageIndex(index)
                          setShowUrlModal(true)
                        }}
                        className="px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
                      >
                        詳細設定
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      リンクタイトル
                    </label>
                    <input
                      type="text"
                      value={message.title || ''}
                      onChange={(e) => updateMessage(index, { title: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="リンクの説明"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>

      {/* 配信順序の説明 */}
      {localMessages.length > 1 && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 mb-1">
            <i className="fas fa-info-circle mr-1"></i>
            配信順序について
          </h4>
          <p className="text-sm text-blue-700">
            上から順番に{localMessages.length}個のメッセージが連続して配信されます。
            順序を変更したい場合は↑↓ボタンで調整してください。
          </p>
        </div>
      )}

      {/* 画像設定モーダル */}
      {showImageModal && (
        <ImageModal
          onClose={() => {
            setShowImageModal(false)
            setEditingMessageIndex(null)
          }}
          onSave={addImageToMessage}
        />
      )}

      {/* URL設定モーダル */}
      {showUrlModal && (
        <UrlModal
          onClose={() => {
            setShowUrlModal(false)
            setEditingMessageIndex(null)
          }}
          onSave={addUrlToMessage}
        />
      )}
    </div>
  )
}
function BranchFlowEditor({ branches, onUpdate, availableTags }) {
  const [localBranches, setLocalBranches] = useState(branches || [])
  const [showImageModal, setShowImageModal] = useState(false)
  const [showUrlModal, setShowUrlModal] = useState(false)
  const [editingStepId, setEditingStepId] = useState(null)
  const [editingBranchId, setEditingBranchId] = useState(null)

  const addBranch = () => {
    const newBranch = {
      id: Date.now(),
      name: `分岐パターン${localBranches.length + 1}`,
      conditions: [
        {
          id: Date.now() + 1,
          type: 'tag',
          operator: 'has',
          value: ''
        }
      ],
      logic: 'AND',
      steps: [
        {
          id: Date.now() + 2,
          name: '初回メッセージ',
          delay: { value: 0, unit: 'minutes' },
          content: '',
          messages: [],
          attachments: []
        }
      ]
    }
    setLocalBranches([...localBranches, newBranch])
  }

  const updateBranch = (branchId, updates) => {
    setLocalBranches(localBranches.map(branch => 
      branch.id === branchId ? { ...branch, ...updates } : branch
    ))
  }

  const deleteBranch = (branchId) => {
    setLocalBranches(localBranches.filter(branch => branch.id !== branchId))
  }

  const addStepToBranch = (branchId) => {
    setLocalBranches(localBranches.map(branch => {
      if (branch.id === branchId) {
        const newStep = {
          id: Date.now(),
          name: `メッセージ${branch.steps.length + 1}`,
          delay: { value: 1, unit: 'days' },
          content: '',
          messages: [],
          attachments: []
        }
        return {
          ...branch,
          steps: [...branch.steps, newStep]
        }
      }
      return branch
    }))
  }

  const updateStepInBranch = (branchId, stepId, updates) => {
    setLocalBranches(localBranches.map(branch => {
      if (branch.id === branchId) {
        return {
          ...branch,
          steps: branch.steps.map(step =>
            step.id === stepId ? { ...step, ...updates } : step
          )
        }
      }
      return branch
    }))
  }

  const deleteStepFromBranch = (branchId, stepId) => {
    setLocalBranches(localBranches.map(branch => {
      if (branch.id === branchId && branch.steps.length > 1) {
        return {
          ...branch,
          steps: branch.steps.filter(step => step.id !== stepId)
        }
      }
      return branch
    }))
  }

  const addConditionToBranch = (branchId) => {
    setLocalBranches(localBranches.map(branch => {
      if (branch.id === branchId) {
        const newCondition = {
          id: Date.now(),
          type: 'tag',
          operator: 'has',
          value: ''
        }
        return {
          ...branch,
          conditions: [...branch.conditions, newCondition]
        }
      }
      return branch
    }))
  }

  const updateConditionInBranch = (branchId, conditionId, updates) => {
    setLocalBranches(localBranches.map(branch => {
      if (branch.id === branchId) {
        return {
          ...branch,
          conditions: branch.conditions.map(condition =>
            condition.id === conditionId ? { ...condition, ...updates } : condition
          )
        }
      }
      return branch
    }))
  }

  const deleteConditionFromBranch = (branchId, conditionId) => {
    setLocalBranches(localBranches.map(branch => {
      if (branch.id === branchId && branch.conditions.length > 1) {
        return {
          ...branch,
          conditions: branch.conditions.filter(condition => condition.id !== conditionId)
        }
      }
      return branch
    }))
  }

  const getConditionTypes = () => [
    { value: 'tag', label: 'タグを持っている', icon: '🏷️' },
  ]

  const getValueInput = (condition, branchId) => {
    switch (condition.type) {
      case 'tag':
        return (
          <select
            value={condition.value}
            onChange={(e) => updateConditionInBranch(branchId, condition.id, { value: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">タグを選択</option>
            {availableTags.map(tag => (
              <option key={tag.id} value={tag.id}>{tag.name}</option>
            ))}
          </select>
        )
      case 'user_type':
        return (
          <select
            value={condition.value}
            onChange={(e) => updateConditionInBranch(branchId, condition.id, { value: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">選択してください</option>
            <option value="new">新規ユーザー（7日以内）</option>
            <option value="returning">リピーター（8日以上）</option>
            <option value="active">アクティブユーザー</option>
            <option value="vip">VIPユーザー</option>
          </select>
        )
      case 'gender':
        return (
          <select
            value={condition.value}
            onChange={(e) => updateConditionInBranch(branchId, condition.id, { value: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">選択してください</option>
            <option value="male">男性</option>
            <option value="female">女性</option>
          </select>
        )
      case 'age':
        return (
          <div className="flex items-center gap-2">
            <select
              value={condition.operator || 'greater'}
              onChange={(e) => updateConditionInBranch(branchId, condition.id, { operator: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="greater">以上</option>
              <option value="less">以下</option>
              <option value="equals">ちょうど</option>
            </select>
            <input
              type="number"
              value={condition.value}
              onChange={(e) => updateConditionInBranch(branchId, condition.id, { value: e.target.value })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="年齢"
            />
            <span className="text-sm text-gray-500">歳</span>
          </div>
        )
      case 'prefecture':
        return (
          <select
            value={condition.value}
            onChange={(e) => updateConditionInBranch(branchId, condition.id, { value: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">都道府県を選択</option>
            <option value="tokyo">東京都</option>
            <option value="osaka">大阪府</option>
            <option value="kanagawa">神奈川県</option>
            <option value="aichi">愛知県</option>
            <option value="fukuoka">福岡県</option>
          </select>
        )
      case 'follow_days':
        return (
          <div className="flex items-center gap-2">
            <select
              value={condition.operator || 'greater'}
              onChange={(e) => updateConditionInBranch(branchId, condition.id, { operator: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="greater">以上</option>
              <option value="less">以下</option>
            </select>
            <input
              type="number"
              value={condition.value}
              onChange={(e) => updateConditionInBranch(branchId, condition.id, { value: e.target.value })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="日数"
            />
            <span className="text-sm text-gray-500">日</span>
          </div>
        )
      default:
        return (
          <input
            type="text"
            value={condition.value}
            onChange={(e) => updateConditionInBranch(branchId, condition.id, { value: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="値を入力"
          />
        )
    }
  }

  const getConditionDescription = (condition) => {
    const valueLabels = {
      new: '新規ユーザー',
      returning: 'リピーター',
      active: 'アクティブユーザー',
      vip: 'VIPユーザー',
      male: '男性',
      female: '女性',
      tokyo: '東京都',
      osaka: '大阪府',
      kanagawa: '神奈川県',
      aichi: '愛知県',
      fukuoka: '福岡県'
    }

    const tagName = condition.type === 'tag' ? 
      availableTags.find(tag => tag.id == condition.value)?.name : 
      valueLabels[condition.value]

    switch (condition.type) {
      case 'tag':
        return `「${tagName}」タグを持っている`
      case 'user_type':
        return `${valueLabels[condition.value]}`
      case 'gender':
        return `${valueLabels[condition.value]}`
      case 'age':
        const ageOp = condition.operator === 'greater' ? '以上' : 
                     condition.operator === 'less' ? '以下' : 'ちょうど'
        return `年齢が${condition.value}歳${ageOp}`
      case 'prefecture':
        return `${valueLabels[condition.value]}`
      case 'follow_days':
        const dayOp = condition.operator === 'greater' ? '以上' : '以下'
        return `フォローして${condition.value}日${dayOp}`
      default:
        return `${condition.type}: ${condition.value}`
    }
  }

  const addImageToStep = (imageData) => {
    if (editingBranchId && editingStepId) {
      const newImage = {
        id: Date.now(),
        type: 'image',
        url: imageData.url,
        alt: imageData.alt || '画像',
        size: imageData.size || 'medium'
      }
      
      setLocalBranches(localBranches.map(branch => {
        if (branch.id === editingBranchId) {
          return {
            ...branch,
            steps: branch.steps.map(step => {
              if (step.id === editingStepId) {
                return {
                  ...step,
                  attachments: [...(step.attachments || []), newImage]
                }
              }
              return step
            })
          }
        }
        return branch
      }))
    }
    setShowImageModal(false)
    setEditingStepId(null)
    setEditingBranchId(null)
  }

  const addUrlToStep = (urlData) => {
    if (editingBranchId && editingStepId) {
      const newUrl = {
        id: Date.now(),
        type: 'url',
        url: urlData.url,
        title: urlData.title || 'リンク',
        description: urlData.description || ''
      }
      
      setLocalBranches(localBranches.map(branch => {
        if (branch.id === editingBranchId) {
          return {
            ...branch,
            steps: branch.steps.map(step => {
              if (step.id === editingStepId) {
                return {
                  ...step,
                  attachments: [...(step.attachments || []), newUrl]
                }
              }
              return step
            })
          }
        }
        return branch
      }))
    }
    setShowUrlModal(false)
    setEditingStepId(null)
    setEditingBranchId(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-lg font-medium text-gray-900">分岐フロー設定</h4>
          <p className="text-sm text-gray-500">条件に応じて異なるメッセージフローを設定できます</p>
        </div>
        <button
          onClick={addBranch}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          <i className="fas fa-plus mr-2"></i>
          分岐を追加
        </button>
      </div>

      {localBranches.length === 0 ? (
        <div className="p-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 text-center">
          <i className="fas fa-code-branch text-gray-400 text-4xl mb-4"></i>
          <h3 className="text-lg font-medium text-gray-900 mb-2">基本フロー</h3>
          <p className="text-sm text-gray-500">分岐を追加すると、ユーザーに応じて異なるメッセージフローを作成できます</p>
        </div>
      ) : (
        <div className="space-y-6">
          {localBranches.map((branch, branchIndex) => (
            <div key={branch.id} className="bg-white border-2 border-blue-200 rounded-lg p-6 shadow-sm">
              {/* 分岐ヘッダー */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                    {branchIndex + 1}
                  </div>
                  <input
                    type="text"
                    value={branch.name}
                    onChange={(e) => updateBranch(branch.id, { name: e.target.value })}
                    className="text-lg font-medium text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none px-1"
                  />
                </div>
                <button
                  onClick={() => deleteBranch(branch.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>

              {/* 条件設定 */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-gray-700">
                    <i className="fas fa-filter mr-2"></i>
                    この条件に当てはまるユーザー
                  </label>
                  {branch.conditions.length > 1 && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">条件の関係:</span>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="AND"
                          checked={branch.logic === 'AND'}
                          onChange={(e) => updateBranch(branch.id, { logic: e.target.value })}
                          className="mr-1"
                        />
                        <span className="text-sm text-blue-700 font-medium">すべて満たす</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="OR"
                          checked={branch.logic === 'OR'}
                          onChange={(e) => updateBranch(branch.id, { logic: e.target.value })}
                          className="mr-1"
                        />
                        <span className="text-sm text-green-700 font-medium">いずれかを満たす</span>
                      </label>
                    </div>
                  )}
                </div>
                
                <div className="space-y-3">
                  {branch.conditions.map((condition, conditionIndex) => (
                    <div key={condition.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-3 mb-3">
                        {conditionIndex > 0 && (
                          <div className={`px-2 py-1 rounded text-xs font-medium ${
                            branch.logic === 'AND' 
                              ? 'bg-blue-100 text-blue-700' 
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {branch.logic === 'AND' ? 'かつ' : 'または'}
                          </div>
                        )}
                        <select
                          value={condition.type}
                          onChange={(e) => updateConditionInBranch(branch.id, condition.id, { 
                            type: e.target.value, 
                            value: '', 
                            operator: 'has' 
                          })}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">条件の種類を選択</option>
                          {getConditionTypes().map(type => (
                            <option key={type.value} value={type.value}>
                              {type.icon} {type.label}
                            </option>
                          ))}
                        </select>
                        {branch.conditions.length > 1 && (
                          <button
                            onClick={() => deleteConditionFromBranch(branch.id, condition.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        )}
                      </div>

                      {condition.type && (
                        <div className="mb-3">
                          {getValueInput(condition, branch.id)}
                        </div>
                      )}

                      {condition.type && condition.value && (
                        <div className="text-sm text-gray-600 bg-white p-2 rounded border">
                          <i className="fas fa-arrow-right mr-2 text-gray-400"></i>
                          {getConditionDescription(condition)}
                        </div>
                      )}
                    </div>
                  ))}
                  
                  <button
                    onClick={() => addConditionToBranch(branch.id)}
                    className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all text-sm"
                  >
                    <i className="fas fa-plus mr-2"></i>
                    条件を追加
                  </button>
                </div>
              </div>

              {/* メッセージフロー */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium text-gray-700">
                    <i className="fas fa-comments mr-2"></i>
                    このユーザーへのメッセージフロー
                  </label>
                  <button
                    onClick={() => addStepToBranch(branch.id)}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                  >
                    <i className="fas fa-plus mr-1"></i>
                    ステップ追加
                  </button>
                </div>

                <div className="space-y-4">
                  {branch.steps.map((step, stepIndex) => (
                    <div key={step.id} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3">
                            {stepIndex + 1}
                          </div>
                          <input
                            type="text"
                            value={step.name}
                            onChange={(e) => updateStepInBranch(branch.id, step.id, { name: e.target.value })}
                            className="font-medium bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none px-1"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          {/* タイミング設定 */}
                          <div className="flex items-center gap-1 text-xs">
                            {stepIndex === 0 ? (
                              <span className="px-2 py-1 bg-green-100 text-green-700 rounded">即時</span>
                            ) : (
                              <>
                                <input
                                  type="number"
                                  value={step.delay.value}
                                  onChange={(e) => updateStepInBranch(branch.id, step.id, { 
                                    delay: { ...step.delay, value: parseInt(e.target.value) || 0 }
                                  })}
                                  className="w-12 px-1 py-1 border border-gray-300 rounded text-center"
                                  min="0"
                                />
                                <select
                                  value={step.delay.unit}
                                  onChange={(e) => updateStepInBranch(branch.id, step.id, { 
                                    delay: { ...step.delay, unit: e.target.value }
                                  })}
                                  className="px-1 py-1 border border-gray-300 rounded text-xs"
                                >
                                  <option value="minutes">分後</option>
                                  <option value="hours">時間後</option>
                                  <option value="days">日後</option>
                                </select>
                              </>
                            )}
                          </div>
                          {branch.steps.length > 1 && (
                            <button
                              onClick={() => deleteStepFromBranch(branch.id, step.id)}
                              className="text-gray-400 hover:text-red-500 transition-colors p-1"
                            >
                              <i className="fas fa-times text-xs"></i>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* 複数メッセージエディター */}
                      <div className="bg-white p-3 rounded border">
                        <MultiMessageEditor
                          messages={step.messages || []}
                          onUpdate={(messages) => updateStepInBranch(branch.id, step.id, { messages })}
                          availableTags={availableTags}
                        />
                      </div>

                      {/* ステップ間の矢印 */}
                      {stepIndex < branch.steps.length - 1 && (
                        <div className="flex justify-center mt-4">
                          <i className="fas fa-arrow-down text-green-500"></i>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* デフォルトフローの説明 */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h4 className="text-sm font-medium text-yellow-800 mb-2">
              <i className="fas fa-info-circle mr-2"></i>
              どの分岐にも当てはまらないユーザーについて
            </h4>
            <p className="text-sm text-yellow-700">
              上記の分岐に当てはまらないユーザーには、基本のメッセージフローが適用されます。
            </p>
          </div>
        </div>
      )}
    </div>
  )

  useEffect(() => {
    onUpdate(localBranches)
  }, [localBranches])
}

// インラインエディタ
function InlineEditor({ step, onUpdate, onClose, availableTags }) {
  const [content, setContent] = useState(step.content || '')
  const [delay, setDelay] = useState(step.delay)
  const [branches, setBranches] = useState(step.branches || [])
  const [activeTab, setActiveTab] = useState('message')
  const [attachments, setAttachments] = useState(step.attachments || [])
  const [showImageModal, setShowImageModal] = useState(false)
  const [showUrlModal, setShowUrlModal] = useState(false)

  const handleSave = () => {
    onUpdate({ content, delay, branches, attachments })
    onClose()
  }

  const addImage = (imageData) => {
    const newImage = {
      id: Date.now(),
      type: 'image',
      url: imageData.url,
      alt: imageData.alt || '画像',
      size: imageData.size || 'medium'
    }
    setAttachments([...attachments, newImage])
  }

  const addUrl = (urlData) => {
    const newUrl = {
      id: Date.now(),
      type: 'url',
      url: urlData.url,
      title: urlData.title || 'リンク',
      description: urlData.description || ''
    }
    setAttachments([...attachments, newUrl])
  }

  const removeAttachment = (id) => {
    setAttachments(attachments.filter(item => item.id !== id))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl shadow-xl max-h-[90vh] overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">{step.name} を編集</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* タブナビゲーション */}
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('message')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'message'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className="fas fa-comment mr-2"></i>
              基本メッセージ
            </button>
            <button
              onClick={() => setActiveTab('branches')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'branches'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className="fas fa-code-branch mr-2"></i>
              分岐フロー
              {branches.length > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                  {branches.length}
                </span>
              )}
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'message' ? (
            <div className="space-y-4">
              {/* タイミング設定 */}
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-gray-700">配信タイミング:</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={delay.value}
                    onChange={(e) => setDelay({...delay, value: parseInt(e.target.value) || 0})}
                    className="w-20 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                  />
                  <select
                    value={delay.unit}
                    onChange={(e) => setDelay({...delay, unit: e.target.value})}
                    className="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="minutes">分後</option>
                    <option value="hours">時間後</option>
                    <option value="days">日後</option>
                  </select>
                </div>
              </div>

              {/* メッセージ入力 */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    {branches.length > 0 ? '基本メッセージ内容（分岐条件に当てはまらない場合）:' : 'メッセージ内容:'}
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setContent(content + '{name}')}
                      className="text-xs text-blue-600 hover:text-blue-700 flex items-center"
                    >
                      <i className="fas fa-user mr-1"></i>
                      名前を挿入
                    </button>
                    <button
                      onClick={() => setShowImageModal(true)}
                      className="text-xs text-green-600 hover:text-green-700 flex items-center"
                    >
                      <i className="fas fa-image mr-1"></i>
                      画像を追加
                    </button>
                    <button
                      onClick={() => setShowUrlModal(true)}
                      className="text-xs text-purple-600 hover:text-purple-700 flex items-center"
                    >
                      <i className="fas fa-link mr-1"></i>
                      URLを追加
                    </button>
                  </div>
                </div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={6}
                  placeholder="メッセージを入力してください..."
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-500">{content.length}/500文字</span>
                  <span className="text-xs text-gray-500">{`{name}`}で友だちの名前が表示されます</span>
                </div>
              </div>

              {/* 添付ファイル一覧 */}
              {attachments.length > 0 && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-3 block">添付コンテンツ:</label>
                  <div className="space-y-3">
                    {attachments.map((attachment) => (
                      <div key={attachment.id} className="flex items-center p-3 bg-gray-50 rounded-lg border">
                        {attachment.type === 'image' ? (
                          <>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                              <i className="fas fa-image text-green-600"></i>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">{attachment.alt}</p>
                              <p className="text-xs text-gray-500">{attachment.url}</p>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                              <i className="fas fa-link text-purple-600"></i>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">{attachment.title}</p>
                              <p className="text-xs text-gray-500">{attachment.url}</p>
                            </div>
                          </>
                        )}
                        <button
                          onClick={() => removeAttachment(attachment.id)}
                          className="text-gray-400 hover:text-red-500 ml-3"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <BranchFlowEditor
              branches={branches}
              onUpdate={setBranches}
              availableTags={availableTags}
            />
          )}
        </div>
        
        <div className="p-4 border-t flex justify-between items-center">
          <div className="text-sm text-gray-500">
            {branches.length > 0 && (
              <span className="mr-4">
                <i className="fas fa-code-branch mr-1 text-purple-500"></i>
                {branches.length}個の分岐フロー
              </span>
            )}
            {attachments.length > 0 && (
              <span>
                <i className="fas fa-paperclip mr-1 text-green-500"></i>
                {attachments.length}個の添付コンテンツ
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
              キャンセル
            </button>
            <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              保存
            </button>
          </div>
        </div>
      </div>

      {/* 画像追加モーダル */}
      {showImageModal && (
        <ImageModal
          onClose={() => setShowImageModal(false)}
          onSave={addImage}
        />
      )}

      {/* URL追加モーダル */}
      {showUrlModal && (
        <UrlModal
          onClose={() => setShowUrlModal(false)}
          onSave={addUrl}
        />
      )}
    </div>
  )
}

// シナリオ作成ページ
function CreateScenario() {
  const [currentStep, setCurrentStep] = useState(1) // 1: 基本情報, 2: シナリオ設定
  const [scenario, setScenario] = useState({
    name: '',
    description: '',
    trigger: 'friend_add',
    targetTags: [],
    scheduleDateTime: { 
      date: new Date().toISOString().split('T')[0], // 今日の日付
      hour: 9, 
      minute: 0 
    }, // 特定日時用
    steps: [
      {
        id: 1,
        type: 'message',
        name: 'ウェルカムメッセージ',
        delay: { value: 0, unit: 'minutes' },
        content: '',
        messages: [],
        branches: [],
        attachments: []
      }
    ]
  })

  const [activeStep, setActiveStep] = useState(1)
  const [activeTab, setActiveTab] = useState('message')
  const [showTagModal, setShowTagModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showImageModal, setShowImageModal] = useState(false)
  const [showUrlModal, setShowUrlModal] = useState(false)
  const [editingStep, setEditingStep] = useState(null)
  const [previewMode, setPreviewMode] = useState(false)

  // ダミータグ
  const availableTags = [
    { id: 1, name: 'VIP', color: '#7c3aed' },
    { id: 2, name: '優良顧客', color: '#2563eb' },
    { id: 3, name: '新規顧客', color: '#059669' },
    { id: 4, name: 'リピーター', color: '#ea580c' },
    { id: 5, name: '休眠顧客', color: '#6b7280' },
    { id: 6, name: '東京', color: '#06b6d4' }
  ]

  // 基本情報の検証
  const canProceedToScenario = () => {
    return scenario.name.trim() !== ''
  }

  // ステップ追加
  const addStep = () => {
    if (scenario.steps.length >= 5) {
      alert('ステップは最大5つまでです')
      return
    }

    const newStep = {
      id: Date.now(),
      type: 'message',
      name: `メッセージ${scenario.steps.length + 1}`,
      delay: { value: 1, unit: 'days' },
      content: '',
      messages: [],
      branches: [],
      attachments: []
    }

    setScenario({
      ...scenario,
      steps: [...scenario.steps, newStep]
    })
    setActiveStep(newStep.id)
    setEditingStep(newStep)
  }

  // ステップ削除
  const deleteStep = (stepId) => {
    if (scenario.steps.length === 1) {
      alert('最低1つのステップが必要です')
      return
    }

    const newSteps = scenario.steps.filter(s => s.id !== stepId)
    setScenario({
      ...scenario,
      steps: newSteps
    })
    setActiveStep(newSteps[0].id)
  }

  // ステップ複製
  const duplicateStep = (stepId) => {
    const stepToDuplicate = scenario.steps.find(s => s.id === stepId)
    if (!stepToDuplicate) return

    const newStep = {
      ...stepToDuplicate,
      id: Date.now(),
      name: `${stepToDuplicate.name}のコピー`
    }

    const stepIndex = scenario.steps.findIndex(s => s.id === stepId)
    const newSteps = [...scenario.steps]
    newSteps.splice(stepIndex + 1, 0, newStep)

    setScenario({
      ...scenario,
      steps: newSteps
    })
    setActiveStep(newStep.id)
  }

  // ステップ更新
  const updateStep = (stepId, updates) => {
    setScenario({
      ...scenario,
      steps: scenario.steps.map(step => 
        step.id === stepId ? { ...step, ...updates } : step
      )
    })
  }

  // 画像追加
  const addImage = (imageData) => {
    const newImage = {
      id: Date.now(),
      type: 'image',
      url: imageData.url,
      alt: imageData.alt || '画像',
      size: imageData.size || 'medium'
    }
    const currentAttachments = selectedStep.attachments || []
    updateStep(selectedStep.id, { attachments: [...currentAttachments, newImage] })
  }

  // URL追加
  const addUrl = (urlData) => {
    const newUrl = {
      id: Date.now(),
      type: 'url',
      url: urlData.url,
      title: urlData.title || 'リンク',
      description: urlData.description || ''
    }
    const currentAttachments = selectedStep.attachments || []
    updateStep(selectedStep.id, { attachments: [...currentAttachments, newUrl] })
  }

  const selectedStep = scenario.steps.find(s => s.id === activeStep)

  // 日時フォーマット関数
  function formatDateTime(dateTime) {
    const date = new Date(dateTime.date)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = dateTime.hour.toString().padStart(2, '0')
    const minute = dateTime.minute.toString().padStart(2, '0')
    
    return `${year}年${month}月${day}日 ${hour}:${minute}`
  }

  const navigate = useNavigate()

  return (
    <div className="flex h-screen bg-gray-50">
      <Menu />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button className="mr-4 text-gray-600 hover:text-gray-900" onClick={()=> navigate(`/stepMessage?token=${token}`)}>
                  <i className="fas fa-arrow-left"></i>
                </button>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">新規シナリオ作成</h1>
                  <p className="text-sm text-gray-500">
                    {currentStep === 1 ? '基本情報を設定' : 'メッセージの流れを作成'}
                  </p>
                </div>
              </div>
              
              {/* ツールバー */}
              <div className="flex items-center gap-3">
                {currentStep === 2 && (
                  <>
                    <button
                      onClick={() => setPreviewMode(!previewMode)}
                      className={`px-3 py-2 rounded text-sm transition-all ${
                        previewMode 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <i className="fas fa-eye mr-2"></i>
                      プレビュー
                    </button>
                    <div className="border-l border-gray-300 h-6"></div>
                  </>
                )}
                
                <button 
                  onClick={() => setCurrentStep(1)}
                  className={`px-3 py-2 rounded text-sm transition-all ${
                    currentStep >= 1 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  1. 基本設定
                </button>
                <button 
                  onClick={() => canProceedToScenario() ? setCurrentStep(2) : null}
                  className={`px-3 py-2 rounded text-sm transition-all ${
                    currentStep >= 2 ? 'bg-blue-100 text-blue-700' : 
                    canProceedToScenario() ? 'bg-gray-100 text-gray-500 cursor-pointer hover:bg-gray-200' : 
                    'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  2. シナリオ作成
                </button>
                
                <div className="border-l border-gray-300 h-6"></div>
                
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
                  <i className="fas fa-save mr-2"></i>
                  下書き保存
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                  <i className="fas fa-rocket mr-2"></i>
                  作成
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* メインコンテンツ */}
        <div className="flex-1 overflow-hidden justify-center text-center items-center">
          {currentStep === 1 ? (
            /* ステップ1: 基本情報設定 */
            <div className="h-full overflow-auto p-8 flex justify-center items-center">
              <div className="max-w-4xl mx-auto w-full">
                <div className="grid grid-cols-2 gap-8">
                  {/* 左側：基本設定 */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">基本情報</h2>

                    <div className="space-y-6">
                      {/* シナリオ名 */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                          シナリオ名 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={scenario.name}
                          onChange={(e) => setScenario({...scenario, name: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="例: 新規友だち向けウェルカムメッセージ"
                        />
                      </div>

                      {/* 説明 */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 text-left">説明（任意）</label>
                        <textarea
                          value={scenario.description}
                          onChange={(e) => setScenario({...scenario, description: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          rows={3}
                          placeholder="このシナリオの目的や内容をメモしておきましょう"
                        />
                      </div>

                      {/* 対象ユーザー */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3 text-left">対象ユーザー</label>
                        <button
                        onClick={() => setShowTagModal(true)}
                        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all"
                        >
                        {scenario.targetTags.length > 0 || scenario.targetActions?.length > 0 ? (
                              <div>
                              {/* タグの表示 */}
                              {scenario.targetTags.length > 0 && (
                              <div className="mb-3">
                                    <div className="text-xs text-gray-500 mb-1 text-left">対象タグ:</div>
                                    <div className="flex flex-wrap gap-2 justify-center">
                                    {scenario.targetTags.map((tagId) => {
                                    const tag = availableTags.find(t => t.id === tagId)
                                    return tag ? (
                                          <span key={tag.id} className="inline-flex items-center px-3 py-1 bg-white border border-gray-200 rounded-full text-sm">
                                          <div className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: tag.color }} />
                                          {tag.name}
                                          </span>
                                    ) : null
                                    })}
                                    </div>
                              </div>
                              )}
                              
                              {/* 流入アクションの表示 */}
                              {scenario.targetActions?.length > 0 && (
                              <div className="mb-2">
                                    <div className="text-xs text-gray-500 mb-1 text-left">流入アクション:</div>
                                    <div className="flex flex-wrap gap-2 justify-center">
                                    {scenario.targetActions.map((actionId) => {
                                    const action = availableActions?.find(a => a.id === actionId)
                                    return action ? (
                                          <span key={action.id} className="inline-flex items-center px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-sm">
                                          <i className={`${action.icon} text-blue-600 mr-2 text-xs`}></i>
                                          {action.name}
                                          </span>
                                    ) : null
                                    })}
                                    </div>
                              </div>
                              )}
                              
                              <p className="text-xs text-gray-500 mt-2">クリックして編集</p>
                              </div>
                        ) : (
                              <div>
                              <i className="fas fa-users text-gray-400 text-2xl mb-2"></i>
                              <p className="text-sm text-gray-600">全員に配信 / 条件で絞り込み</p>
                              <p className="text-xs text-gray-500 mt-1">タグや流入アクションで配信対象を設定</p>
                              </div>
                        )}
                        </button>
                        </div>
                    </div>
                  </div>

                  {/* 右側：配信トリガー */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">配信トリガー</h2>

                    <div className="space-y-3">
                      {[
                        { value: 'friend_add', label: '友だち追加時', icon: 'fa-user-plus', color: 'text-green-500', description: '新規友だちに自動配信' },
                        { value: 'specific_time', label: '特定の日時', icon: 'fa-calendar-alt', color: 'text-purple-500', description: '指定した日時に配信' },
                        { value: 'manual', label: '手動実行', icon: 'fa-play-circle', color: 'text-gray-500', description: '管理者が手動で配信開始' },
                        { value: 'user_action', label: 'ユーザーアクション', icon: 'fa-hand-pointer', color: 'text-orange-500', description: 'ボタンクリック等で配信', upcoming: true }
                      ].map(trigger => (
                        <div key={trigger.value}>
                          <label
                            className={`flex items-center p-4 border-2 rounded-lg transition-all ${
                              trigger.upcoming 
                                ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-60'
                                : scenario.trigger === trigger.value
                                  ? 'border-blue-500 bg-blue-50 cursor-pointer'
                                  : 'border-gray-200 hover:border-gray-300 cursor-pointer'
                            }`}
                          >
                            <input
                              type="radio"
                              value={trigger.value}
                              checked={scenario.trigger === trigger.value}
                              onChange={(e) => {
                                if (!trigger.upcoming) {
                                  setScenario({...scenario, trigger: e.target.value})
                                  if (e.target.value === 'specific_time') {
                                    setShowScheduleModal(true)
                                  }
                                }
                              }}
                              disabled={trigger.upcoming}
                              className="sr-only"
                            />
                            <i className={`fas ${trigger.icon} ${trigger.upcoming ? 'text-gray-400' : trigger.color} text-xl mr-4`}></i>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className={`font-medium ${trigger.upcoming ? 'text-gray-500' : 'text-gray-900'}`}>
                                  {trigger.label}
                                </p>
                                {trigger.upcoming && (
                                  <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                                    Coming Soon
                                  </span>
                                )}
                              </div>
                              <p className={`text-sm ${trigger.upcoming ? 'text-gray-400' : 'text-gray-500'} text-left`}>
                                {trigger.description}
                                {trigger.upcoming && ' （準備中）'}
                              </p>
                            </div>
                            {!trigger.upcoming && scenario.trigger === trigger.value && (
                              <div className="flex items-center gap-2">
                                <i className="fas fa-check-circle text-blue-500"></i>
                                {trigger.value === 'specific_time' && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setShowScheduleModal(true)
                                    }}
                                    className="text-xs text-purple-600 hover:text-purple-700 underline"
                                  >
                                    {formatDateTime(scenario.scheduleDateTime)}
                                  </button>
                                )}
                              </div>
                            )}
                          </label>

                          {/* 手動実行の説明 */}
                          {trigger.value === 'manual' && scenario.trigger === 'manual' && (
                            <div className="mt-3 ml-8 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                              <div className="flex items-start">
                                <i className="fas fa-info-circle text-gray-500 mr-2 mt-0.5"></i>
                                <div>
                                  <p className="text-sm text-gray-700 font-medium mb-1 text-left">手動実行について</p>
                                  <p className="text-xs text-gray-600 text-left">
                                    シナリオ作成後、管理画面から任意のタイミングで配信を開始できます。
                                    一度に複数のユーザーに配信したい場合に便利です。
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 次へボタン */}
                <div className="mt-8 text-center">
                  <button
                    onClick={() => setCurrentStep(2)}
                    disabled={!canProceedToScenario()}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    次へ：シナリオを作成
                    <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ステップ2: シナリオ設定 */
            <div className="flex h-full">
              {!previewMode ? (
                <>
                  {/* 左側：ステップ一覧 */}
                  <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
                    <div className="p-4 border-b border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold text-gray-900">メッセージフロー</h2>
                        <span className="text-sm text-gray-500">{scenario.steps.length}/5</span>
                      </div>
                      
                      <button
                        onClick={addStep}
                        disabled={scenario.steps.length >= 5}
                        className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                      >
                        <i className="fas fa-plus mr-2 text-blue-500"></i>
                        <span className="text-sm font-medium text-gray-700">ステップを追加</span>
                      </button>
                    </div>
                    
                    <div className="flex-1 overflow-auto p-4">
                      <div className="space-y-4">
                        {scenario.steps.map((step, index) => (
                          <DraggableStep
                            key={step.id}
                            step={step}
                            index={index}
                            isActive={activeStep === step.id}
                            onClick={() => setActiveStep(step.id)}
                            onDelete={() => deleteStep(step.id)}
                            onDuplicate={() => duplicateStep(step.id)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 右側：詳細編集エリア */}
                  <div className="flex-1 bg-gray-50 p-6 overflow-auto">
                    {selectedStep ? (
                      <div className="max-w-4xl mx-auto">
                        {/* 基本情報サマリー */}
                        <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900 text-left">{scenario.name}</h3>
                              <p className="text-sm text-gray-500 mt-1">
                                {scenario.trigger === 'friend_add' && '友だち追加時に自動配信'}
                                {scenario.trigger === 'specific_time' && `${formatDateTime(scenario.scheduleDateTime)} に配信`}
                                {scenario.trigger === 'manual' && '手動実行で配信'}
                                {scenario.targetTags.length > 0 && ` • ${scenario.targetTags.length}個のタグで絞り込み`}
                              </p>
                            </div>
                            <button
                              onClick={() => setCurrentStep(1)}
                              className="text-sm text-blue-600 hover:text-blue-700"
                            >
                              <i className="fas fa-edit mr-1"></i>
                              編集
                            </button>
                          </div>
                        </div>

                        {/* タブナビゲーション */}
                        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                          <div className="border-b border-gray-200">
                            <div className="flex">
                              <button
                                onClick={() => setActiveTab('message')}
                                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                                  activeTab === 'message'
                                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                }`}
                              >
                                <i className="fas fa-comment mr-2"></i>
                                基本メッセージ
                              </button>
                              <button
                                onClick={() => setActiveTab('branches')}
                                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                                  activeTab === 'branches'
                                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                }`}
                              >
                                <i className="fas fa-code-branch mr-2"></i>
                                分岐フロー
                                {selectedStep.branches && selectedStep.branches.length > 0 && (
                                  <span className="ml-1 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                                    {selectedStep.branches.length}
                                  </span>
                                )}
                              </button>
                            </div>
                          </div>

                          <div className="p-6">
                            {activeTab === 'message' ? (
                              <div className="space-y-4">
                                {/* タイミング設定 */}
                                <div className="flex items-center gap-4">
                                  <label className="text-sm font-medium text-gray-700">配信タイミング:</label>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="number"
                                      value={selectedStep.delay.value}
                                      onChange={(e) => updateStep(selectedStep.id, { 
                                        delay: { ...selectedStep.delay, value: parseInt(e.target.value) || 0 }
                                      })}
                                      className="w-20 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                      min="0"
                                    />
                                    <select
                                      value={selectedStep.delay.unit}
                                      onChange={(e) => updateStep(selectedStep.id, { 
                                        delay: { ...selectedStep.delay, unit: e.target.value }
                                      })}
                                      className="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                      <option value="minutes">分後</option>
                                      <option value="hours">時間後</option>
                                      <option value="days">日後</option>
                                    </select>
                                  </div>
                                </div>

                                {/* 複数メッセージエディター */}
                                <MultiMessageEditor
                                  messages={selectedStep.messages || []}
                                  onUpdate={(messages) => updateStep(selectedStep.id, { messages })}
                                  availableTags={availableTags}
                                />
                              </div>
                            ) : (
                              <BranchFlowEditor
                                branches={selectedStep.branches || []}
                                onUpdate={(branches) => updateStep(selectedStep.id, { branches })}
                                availableTags={availableTags}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <i className="fas fa-mouse-pointer text-gray-300 text-4xl mb-4"></i>
                        <p className="text-gray-500">左側からステップを選択してください</p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                /* プレビューモード */
                <div className="flex-1 bg-gray-100 p-8">
                  <div className="max-w-4xl mx-auto">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6 text-center">フロープレビュー</h2>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* 基本フロー */}
                      <div className="bg-white rounded-lg p-6 shadow-sm">
                        <h3 className="text-md font-semibold text-gray-900 mb-4 flex items-center">
                          <i className="fas fa-users mr-2 text-blue-500"></i>
                          基本フロー
                        </h3>
                        <div className="space-y-3">
                          {scenario.steps.map((step, index) => (
                            <div key={step.id} className="flex items-start gap-3">
                              <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {index + 1}
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-medium">{step.name}</div>
                                <div className="text-xs text-gray-500">
                                  {index === 0 ? '即時' : `${step.delay.value}${step.delay.unit === 'days' ? '日' : '時間'}後`}
                                </div>
                                <div className="text-sm text-gray-600 mt-1 bg-gray-50 p-2 rounded">
                                  {step.content?.replace('{name}', 'ユーザー') || 'メッセージ未設定'}
                                </div>
                                {step.branches && step.branches.length > 0 && (
                                  <div className="text-xs text-purple-600 mt-1">
                                    <i className="fas fa-code-branch mr-1"></i>
                                    {step.branches.length}個の分岐フロー設定済み
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 分岐フロー */}
                      <div className="space-y-4">
                        {scenario.steps.map((step) => (
                          step.branches && step.branches.length > 0 && (
                            <div key={step.id} className="bg-white rounded-lg p-6 shadow-sm">
                              <h3 className="text-md font-semibold text-gray-900 mb-4 flex items-center">
                                <i className="fas fa-code-branch mr-2 text-purple-500"></i>
                                {step.name} の分岐フロー
                              </h3>
                              {step.branches.map((branch) => (
                                <div key={branch.id} className="border border-blue-200 rounded-lg p-4 bg-blue-50 mb-4">
                                  <h4 className="font-medium text-gray-900 mb-2">{branch.name}</h4>
                                  <div className="space-y-2">
                                    {branch.steps?.map((branchStep, stepIndex) => (
                                      <div key={branchStep.id} className="flex items-start gap-2">
                                        <div className="w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                          {stepIndex + 1}
                                        </div>
                                        <div className="flex-1">
                                          <div className="text-xs text-gray-500">
                                            {stepIndex === 0 ? '即時' : `${branchStep.delay.value}${branchStep.delay.unit === 'days' ? '日' : '時間'}後`}
                                          </div>
                                          <div className="text-sm bg-white p-2 rounded border">
                                            {branchStep.content?.replace('{name}', 'ユーザー') || 'メッセージ未設定'}
                                            {branchStep.attachments && branchStep.attachments.length > 0 && (
                                              <div className="mt-2 space-y-1">
                                                {branchStep.attachments.map((attachment) => (
                                                  <div key={attachment.id} className="flex items-center text-xs text-gray-600">
                                                    {attachment.type === 'image' ? (
                                                      <>
                                                        <i className="fas fa-image text-green-600 mr-1"></i>
                                                        画像: {attachment.alt}
                                                      </>
                                                    ) : (
                                                      <>
                                                        <i className="fas fa-link text-purple-600 mr-1"></i>
                                                        リンク: {attachment.title}
                                                      </>
                                                    )}
                                                  </div>
                                                ))}
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 画像追加モーダル */}
      {showImageModal && (
        <ImageModal
          onClose={() => setShowImageModal(false)}
          onSave={(imageData) => {
            addImage(imageData)
            setShowImageModal(false)
          }}
        />
      )}

      {/* URL追加モーダル */}
      {showUrlModal && (
        <UrlModal
          onClose={() => setShowUrlModal(false)}
          onSave={(urlData) => {
            addUrl(urlData)
            setShowUrlModal(false)
          }}
        />
      )}

      {/* インラインエディタ */}
      {editingStep && (
        <InlineEditor
          step={editingStep}
          onUpdate={(updates) => updateStep(editingStep.id, updates)}
          onClose={() => setEditingStep(null)}
          availableTags={availableTags}
        />
      )}

      {/* スケジュール設定モーダル */}
      {showScheduleModal && (
        <ScheduleModal
          dateTime={scenario.scheduleDateTime}
          onClose={() => setShowScheduleModal(false)}
          onSave={(dateTime) => {
            setScenario({...scenario, scheduleDateTime: dateTime})
            setShowScheduleModal(false)
          }}
        />
      )}

      {/* タグ選択モーダル */}
      {showTagModal && (
        <TagSelectionModal
          availableTags={availableTags}
          selectedTags={scenario.targetTags}
          onClose={() => setShowTagModal(false)}
          onSave={(tags) => {
            setScenario({...scenario, targetTags: tags})
            setShowTagModal(false)
          }}
        />
      )}
    </div>
  )
}

// スケジュール設定モーダル
function ScheduleModal({ dateTime, onClose, onSave }) {
  const [tempDateTime, setTempDateTime] = useState(dateTime)

  const formatDateTime = (dt) => {
    const date = new Date(dt.date)
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = dt.hour.toString().padStart(2, '0')
    const minute = dt.minute.toString().padStart(2, '0')
    
    return `${year}年${month}月${day}日 ${hour}:${minute}`
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center">
            <i className="fas fa-calendar-alt text-purple-600 mr-2"></i>
            配信日時を設定
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          {/* 日付選択 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <i className="fas fa-calendar mr-2 text-purple-500"></i>
              配信日
            </label>
            <input
              type="date"
              value={tempDateTime.date}
              onChange={(e) => setTempDateTime({...tempDateTime, date: e.target.value})}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
            />
          </div>

          {/* 時刻選択 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <i className="fas fa-clock mr-2 text-purple-500"></i>
              配信時刻
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">時</label>
                <select
                  value={tempDateTime.hour}
                  onChange={(e) => setTempDateTime({...tempDateTime, hour: parseInt(e.target.value)})}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                >
                  {Array.from({ length: 24 }, (_, i) => (
                    <option key={i} value={i}>
                      {i.toString().padStart(2, '0')}時
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">分</label>
                <select
                  value={tempDateTime.minute}
                  onChange={(e) => setTempDateTime({...tempDateTime, minute: parseInt(e.target.value)})}
                  className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                >
                  {[0, 15, 30, 45].map(minute => (
                    <option key={minute} value={minute}>
                      {minute.toString().padStart(2, '0')}分
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* プレビュー表示 */}
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-center mb-2">
              <i className="fas fa-info-circle text-purple-600 mr-2"></i>
              <span className="text-sm font-medium text-purple-700">配信予定</span>
            </div>
            <p className="text-lg font-semibold text-purple-800">
              {formatDateTime(tempDateTime)}
            </p>
            <p className="text-xs text-purple-600 mt-1">
              この日時にメッセージが配信されます
            </p>
          </div>

          {/* よく使われる時刻のクイック選択 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              よく使われる時刻
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { hour: 9, minute: 0, label: '朝 9:00' },
                { hour: 12, minute: 0, label: '昼 12:00' },
                { hour: 18, minute: 0, label: '夕 18:00' },
                { hour: 20, minute: 0, label: '夜 20:00' },
                { hour: 22, minute: 0, label: '夜 22:00' },
                { hour: 10, minute: 30, label: '朝 10:30' }
              ].map(time => (
                <button
                  key={`${time.hour}-${time.minute}`}
                  onClick={() => setTempDateTime({
                    ...tempDateTime, 
                    hour: time.hour, 
                    minute: time.minute
                  })}
                  className="px-3 py-2 text-xs border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-all"
                >
                  {time.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-4 border-t flex justify-end gap-3">
          <button 
            onClick={onClose} 
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
          >
            キャンセル
          </button>
          <button 
            onClick={() => onSave(tempDateTime)} 
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            設定完了
          </button>
        </div>
      </div>
    </div>
  )
}

// タグ選択モーダル
function TagSelectionModal({ 
  availableTags = [], 
  selectedTags = [], 
  availableActions = [], 
  selectedActions = [], 
  onClose, 
  onSave 
}) {
  const [activeTab, setActiveTab] = useState('tags')
  const [tempSelectedTags, setTempSelectedTags] = useState(Array.isArray(selectedTags) ? selectedTags : [])
  const [tempSelectedActions, setTempSelectedActions] = useState(Array.isArray(selectedActions) ? selectedActions : [])

  const handleSave = () => {
    onSave({
      tags: tempSelectedTags,
      actions: tempSelectedActions
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">配信条件を選択</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>
        
        {/* タブナビゲーション */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('tags')}
            className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 ${
              activeTab === 'tags' 
                ? 'border-blue-500 text-blue-600 bg-blue-50' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            🏷️ 対象タグ
          </button>
          <button
            onClick={() => setActiveTab('actions')}
            className={`flex-1 py-3 px-4 text-sm font-medium border-b-2 ${
              activeTab === 'actions' 
                ? 'border-blue-500 text-blue-600 bg-blue-50' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            ➡️ 流入アクション
          </button>
        </div>

        <div className="p-4 max-h-96 overflow-y-auto">
          {activeTab === 'tags' ? (
            <div className="space-y-2">
              <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  checked={tempSelectedTags.length === 0}
                  onChange={() => setTempSelectedTags([])}
                  className="mr-3"
                />
                <div className="flex items-center">
                  👥 <span className="text-sm font-medium ml-2">全員に配信</span>
                </div>
              </label>
              
              <div className="border-t border-gray-200 pt-3 mt-3">
                <p className="text-xs text-gray-500 mb-2">または、タグで絞り込み:</p>
                {availableTags.map(tag => (
                  <label key={tag.id} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={tempSelectedTags.includes(tag.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setTempSelectedTags([...tempSelectedTags, tag.id])
                        } else {
                          setTempSelectedTags(tempSelectedTags.filter(id => id !== tag.id))
                        }
                      }}
                      className="mr-3"
                    />
                    <div className="flex items-center flex-1">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: tag.color }} />
                      <span className="text-sm font-medium">{tag.name}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  checked={tempSelectedActions.length === 0}
                  onChange={() => setTempSelectedActions([])}
                  className="mr-3"
                />
                <div className="flex items-center">
                  🌐 <span className="text-sm font-medium ml-2">全ての流入元</span>
                </div>
              </label>
              
              <div className="border-t border-gray-200 pt-3 mt-3">
                <p className="text-xs text-gray-500 mb-2">または、流入アクションで絞り込み:</p>
                {availableActions.map(action => (
                  <label key={action.id} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={tempSelectedActions.includes(action.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setTempSelectedActions([...tempSelectedActions, action.id])
                        } else {
                          setTempSelectedActions(tempSelectedActions.filter(id => id !== action.id))
                        }
                      }}
                      className="mr-3"
                    />
                    <div className="flex items-center flex-1">
                      <span className="mr-3">{action.icon}</span>
                      <div>
                        <div className="text-sm font-medium">{action.name}</div>
                        <div className="text-xs text-gray-500">{action.description}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
            キャンセル
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            選択
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateScenario