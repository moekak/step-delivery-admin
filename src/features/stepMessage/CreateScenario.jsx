import React, { useState } from 'react'
import Menu from '../../components/ui/Menu'

// シナリオ作成ページ
function CreateScenario() {
  const [scenario, setScenario] = useState({
    name: '',
    description: '',
    trigger: 'friend_add',
    targetTags: [],
    steps: [
      {
        id: 1,
        type: 'message',
        name: 'ステップ1',
        delay: { value: 0, unit: 'minutes' },
        content: '',
        conditions: []
      }
    ]
  })

  const [activeStep, setActiveStep] = useState(1)
  const [showTagModal, setShowTagModal] = useState(false)
  const [showConditionModal, setShowConditionModal] = useState(false)
  const [editingStepId, setEditingStepId] = useState(null)

  // ダミータグ
  const availableTags = [
    { id: 1, name: 'VIP', color: '#7c3aed' },
    { id: 2, name: '優良顧客', color: '#2563eb' },
    { id: 3, name: '新規顧客', color: '#059669' },
    { id: 4, name: 'リピーター', color: '#ea580c' },
    { id: 5, name: '休眠顧客', color: '#6b7280' },
    { id: 6, name: '東京', color: '#06b6d4' }
  ]

  // ステップ追加
  const addStep = () => {
    if (scenario.steps.length >= 5) {
      alert('ステップは最大5つまでです')
      return
    }

    const newStep = {
      id: scenario.steps.length + 1,
      type: 'message',
      name: `ステップ${scenario.steps.length + 1}`,
      delay: { value: 1, unit: 'days' },
      content: '',
      conditions: []
    }

    setScenario({
      ...scenario,
      steps: [...scenario.steps, newStep]
    })
    setActiveStep(newStep.id)
  }

  // ステップ削除
  const deleteStep = (stepId) => {
    if (scenario.steps.length === 1) {
      alert('最低1つのステップが必要です')
      return
    }

    setScenario({
      ...scenario,
      steps: scenario.steps.filter(s => s.id !== stepId)
    })
    setActiveStep(1)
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

  // 条件追加
  const addCondition = (stepId) => {
    const step = scenario.steps.find(s => s.id === stepId)
    if (!step) return

    const newCondition = {
      id: Date.now(),
      type: 'tag',
      operator: 'has',
      value: [],
      action: 'send',
      nextStep: null
    }

    updateStep(stepId, {
      conditions: [...step.conditions, newCondition]
    })
  }

  const currentStep = scenario.steps.find(s => s.id === activeStep)

 return (
    <div className="flex h-screen bg-gray-50">
      <Menu />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button className="mr-4 text-gray-600 hover:text-gray-900">
                  <i className="fas fa-arrow-left"></i>
                </button>
                <h1 className="text-xl font-semibold text-gray-900">新規シナリオ作成</h1>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  下書き保存
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  作成して配信開始
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* メインコンテンツ */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-3 gap-6">
          {/* 左側：基本情報とステップリスト */}
          <div className="col-span-1 space-y-6">
            {/* 基本情報 */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">基本情報</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    シナリオ名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={scenario.name}
                    onChange={(e) => setScenario({...scenario, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="例: ウェルカムメッセージ"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    説明
                  </label>
                  <textarea
                    value={scenario.description}
                    onChange={(e) => setScenario({...scenario, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    rows={3}
                    placeholder="シナリオの目的や内容を記入"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    配信トリガー <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={scenario.trigger}
                    onChange={(e) => setScenario({...scenario, trigger: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="friend_add">友だち追加時</option>
                    <option value="tag_add">タグ付与時</option>
                    <option value="specific_time">特定の時刻</option>
                    <option value="user_action">ユーザーアクション</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    対象タグ
                  </label>
                  <button
                    onClick={() => setShowTagModal(true)}
                    className="w-full p-3 border border-gray-300 rounded-md hover:border-blue-400 hover:bg-blue-50 text-left"
                  >
                    {scenario.targetTags.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {scenario.targetTags.map((tagId) => {
                          const tag = availableTags.find(t => t.id === tagId)
                          return tag ? (
                            <span key={tag.id} className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 rounded-full">
                              <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: tag.color }} />
                              {tag.name}
                            </span>
                          ) : null
                        })}
                      </div>
                    ) : (
                      <span className="text-gray-500">タグを選択</span>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* ステップリスト */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">ステップ一覧</h2>
                <button
                  onClick={addStep}
                  className="text-sm text-blue-600 hover:text-blue-700"
                  disabled={scenario.steps.length >= 5}
                >
                  <i className="fas fa-plus mr-1"></i>
                  ステップ追加
                </button>
              </div>

              <div className="space-y-2">
                {scenario.steps.map((step, index) => (
                  <div
                    key={step.id}
                    onClick={() => setActiveStep(step.id)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      activeStep === step.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-medium mr-3">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{step.name}</p>
                          <p className="text-xs text-gray-500">
                            {step.delay.value === 0 ? 'すぐに送信' : `${step.delay.value}${step.delay.unit === 'minutes' ? '分' : step.delay.unit === 'hours' ? '時間' : '日'}後`}
                          </p>
                        </div>
                      </div>
                      {step.conditions.length > 0 && (
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                          条件分岐あり
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-3">
                最大5ステップまで作成可能（現在: {scenario.steps.length}/5）
              </p>
            </div>
          </div>

          {/* 右側：ステップ詳細設定 */}
          <div className="col-span-2">
            {currentStep && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">{currentStep.name}の設定</h2>
                  {scenario.steps.length > 1 && (
                    <button
                      onClick={() => deleteStep(currentStep.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <i className="fas fa-trash mr-1"></i>
                      削除
                    </button>
                  )}
                </div>

                <div className="space-y-6">
                  {/* ステップ名 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      ステップ名
                    </label>
                    <input
                      type="text"
                      value={currentStep.name}
                      onChange={(e) => updateStep(currentStep.id, { name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  {/* 配信タイミング */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      配信タイミング
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        value={currentStep.delay.value}
                        onChange={(e) => updateStep(currentStep.id, {
                          delay: { ...currentStep.delay, value: parseInt(e.target.value) || 0 }
                        })}
                        className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                        min="0"
                      />
                      <select
                        value={currentStep.delay.unit}
                        onChange={(e) => updateStep(currentStep.id, {
                          delay: { ...currentStep.delay, unit: e.target.value }
                        })}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="minutes">分後</option>
                        <option value="hours">時間後</option>
                        <option value="days">日後</option>
                      </select>
                      <span className="text-sm text-gray-500">
                        {currentStep.id === 1 ? '（友だち追加から）' : '（前のステップから）'}
                      </span>
                    </div>
                  </div>

                  {/* メッセージ内容 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      メッセージ内容
                    </label>
                    <textarea
                      value={currentStep.content}
                      onChange={(e) => updateStep(currentStep.id, { content: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                      rows={6}
                      placeholder="送信するメッセージを入力してください"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {`{name}`}でユーザー名を挿入できます
                    </p>
                  </div>

                  {/* 条件分岐 */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-sm font-medium text-gray-700">
                        条件分岐
                      </label>
                      <button
                        onClick={() => {
                          setEditingStepId(currentStep.id)
                          setShowConditionModal(true)
                        }}
                        className="text-sm text-blue-600 hover:text-blue-700"
                      >
                        <i className="fas fa-plus mr-1"></i>
                        条件を追加
                      </button>
                    </div>

                    {currentStep.conditions.length > 0 ? (
                      <div className="space-y-2">
                        {currentStep.conditions.map((condition, index) => (
                          <div key={condition.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <i className="fas fa-code-branch text-purple-500 mr-2"></i>
                                <span className="text-sm">
                                  タグ「VIP」を持つユーザー → 次のステップへ
                                </span>
                              </div>
                              <button className="text-gray-400 hover:text-red-600">
                                <i className="fas fa-times"></i>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">条件分岐なし（全員に配信）</p>
                    )}
                  </div>

                  {/* リッチメニュー・ボタン設定 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      追加設定
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm">アクションボタンを追加</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm">リッチメニューを表示</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm">既読後にタグを付与</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
            </div>
          </div>
        </div>
      </div>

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

      {/* 条件分岐モーダル */}
      {showConditionModal && (
        <ConditionModal
          onClose={() => setShowConditionModal(false)}
          onSave={(condition) => {
            addCondition(editingStepId)
            setShowConditionModal(false)
          }}
        />
      )}
    </div>
  )

}

// タグ選択モーダル
function TagSelectionModal({ availableTags, selectedTags, onClose, onSave }) {
  const [tempSelected, setTempSelected] = useState(selectedTags)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">対象タグを選択</h3>
        </div>
        <div className="p-4 max-h-96 overflow-y-auto">
          <div className="space-y-2">
            {availableTags.map(tag => (
              <label key={tag.id} className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer">
                <input
                  type="checkbox"
                  checked={tempSelected.includes(tag.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setTempSelected([...tempSelected, tag.id])
                    } else {
                      setTempSelected(tempSelected.filter(id => id !== tag.id))
                    }
                  }}
                  className="mr-3"
                />
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: tag.color }} />
                  <span className="text-sm">{tag.name}</span>
                </div>
              </label>
            ))}
          </div>
        </div>
        <div className="p-4 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
            キャンセル
          </button>
          <button onClick={() => onSave(tempSelected)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            選択
          </button>
        </div>
      </div>
    </div>
  )
}

// 条件分岐モーダル
function ConditionModal({ onClose, onSave }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-lg">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">条件分岐を追加</h3>
        </div>
        <div className="p-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                条件タイプ
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                <option value="tag">タグ</option>
                <option value="action">アクション</option>
                <option value="time">時間</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                条件
              </label>
              <div className="flex items-center gap-2">
                <select className="flex-1 px-3 py-2 border border-gray-300 rounded-md">
                  <option>タグを持っている</option>
                  <option>タグを持っていない</option>
                </select>
                <select className="flex-1 px-3 py-2 border border-gray-300 rounded-md">
                  <option>VIP</option>
                  <option>新規顧客</option>
                  <option>リピーター</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                アクション
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                <option>次のステップへ進む</option>
                <option>特定のステップへジャンプ</option>
                <option>配信を終了</option>
              </select>
            </div>
          </div>
        </div>
        <div className="p-4 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
            キャンセル
          </button>
          <button onClick={() => onSave({})} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            追加
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateScenario