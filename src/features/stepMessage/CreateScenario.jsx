import React, { useState } from 'react'
import Menu from '../../components/ui/Menu'



// シナリオ作成ページ
function CreateScenario() {
      const [currentStep, setCurrentStep] = useState(1) // 1: 基本情報, 2: シナリオ設定
      const [scenario, setScenario] = useState({
            name: '',
            description: '',
            trigger: 'friend_add',
            targetTags: [],
            steps: [
                  {
                  id: 1,
                  type: 'message',
                  name: 'ウェルカムメッセージ',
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

            const newSteps = scenario.steps.filter(s => s.id !== stepId)
            setScenario({
                  ...scenario,
                  steps: newSteps
            })
            setActiveStep(newSteps[0].id)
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

      const selectedStep = scenario.steps.find(s => s.id === activeStep)

  return (
    <div className="flex h-screen bg-gray-50">
      <Menu />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-white border-b border-gray-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button className="mr-4 text-gray-600 hover:text-gray-900">
                  <i className="fas fa-arrow-left"></i>
                </button>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">新規シナリオ作成</h1>
                  <p className="text-sm text-gray-500">
                    {currentStep === 1 ? '基本情報を設定' : 'メッセージの流れを作成'}
                  </p>
                </div>
              </div>
              
              {/* 進捗インジケーター */}
              <div className="flex items-center space-x-2">
                <div className={`flex items-center px-3 py-1 rounded-full ${
                  currentStep >= 1 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  <span className="text-sm font-medium">1. 基本設定</span>
                </div>
                <i className="fas fa-chevron-right text-gray-400"></i>
                <div className={`flex items-center px-3 py-1 rounded-full ${
                  currentStep >= 2 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  <span className="text-sm font-medium">2. シナリオ作成</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* メインコンテンツ */}
        <div className="flex-1 overflow-hidden">
          {currentStep === 1 ? (
            /* ステップ1: 基本情報設定 */
            <div className="h-full flex items-center justify-center p-8">
              <div className="w-full max-w-2xl">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
                    シナリオの基本情報を設定しましょう
                  </h2>

                  <div className="space-y-6">
                    {/* シナリオ名 */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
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
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        説明（任意）
                      </label>
                      <textarea
                        value={scenario.description}
                        onChange={(e) => setScenario({...scenario, description: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={3}
                        placeholder="このシナリオの目的や内容をメモしておきましょう"
                      />
                    </div>

                    {/* 配信トリガー */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        いつ配信を開始しますか？ <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { value: 'friend_add', label: '友だち追加時', icon: 'fa-user-plus', color: 'text-green-500', description: '新規友だちに自動配信' },
                          { value: 'tag_add', label: 'タグ付与時', icon: 'fa-tag', color: 'text-blue-500', description: '特定タグが付いたら配信' },
                          { value: 'specific_time', label: '特定の時刻', icon: 'fa-clock', color: 'text-purple-500', description: '決まった時間に配信' },
                          { value: 'user_action', label: 'ユーザーアクション', icon: 'fa-hand-pointer', color: 'text-orange-500', description: 'ボタンクリック等で配信' }
                        ].map(trigger => (
                          <label
                            key={trigger.value}
                            className={`relative p-4 border-2 rounded-lg cursor-pointer transition-all ${
                              scenario.trigger === trigger.value
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <input
                              type="radio"
                              value={trigger.value}
                              checked={scenario.trigger === trigger.value}
                              onChange={(e) => setScenario({...scenario, trigger: e.target.value})}
                              className="sr-only"
                            />
                            <div className="flex items-start">
                              <i className={`fas ${trigger.icon} ${trigger.color} text-2xl mr-3`}></i>
                              <div>
                                <p className="font-medium text-gray-900">{trigger.label}</p>
                                <p className="text-sm text-gray-500 mt-1">{trigger.description}</p>
                              </div>
                            </div>
                            {scenario.trigger === trigger.value && (
                              <div className="absolute top-2 right-2">
                                <i className="fas fa-check-circle text-blue-500"></i>
                              </div>
                            )}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* 対象ユーザー */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        対象ユーザーを絞り込む（任意）
                      </label>
                      <button
                        onClick={() => setShowTagModal(true)}
                        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all"
                      >
                        {scenario.targetTags.length > 0 ? (
                          <div>
                            <div className="flex flex-wrap gap-2 justify-center mb-2">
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
                            <p className="text-xs text-gray-500">クリックして編集</p>
                          </div>
                        ) : (
                          <div>
                            <i className="fas fa-tags text-gray-400 text-2xl mb-2"></i>
                            <p className="text-sm text-gray-600">タグで配信対象を絞り込む</p>
                          </div>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* 次へボタン */}
                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={() => setCurrentStep(2)}
                      disabled={!canProceedToScenario()}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center"
                    >
                      次へ：シナリオを作成
                      <i className="fas fa-arrow-right ml-2"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ステップ2: シナリオ設定 */
            <div className="flex h-full">
              {/* 左側：ステップフロー */}
              <div className="w-1/2 flex-1 bg-gray-100 overflow-auto">
                <div className="p-8">
                  <div className="max-w-3xl mx-auto">
                    {/* 基本情報サマリー */}
                    <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{scenario.name}</h3>
                          <p className="text-sm text-gray-500 mt-1">
                            {scenario.trigger === 'friend_add' && '友だち追加時に自動配信'}
                            {scenario.trigger === 'tag_add' && 'タグ付与時に自動配信'}
                            {scenario.trigger === 'specific_time' && '特定の時刻に自動配信'}
                            {scenario.trigger === 'user_action' && 'ユーザーアクション時に配信'}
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

                    {/* ステップフロー */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">メッセージフロー</h2>
                        <span className="text-sm text-gray-500">
                          {scenario.steps.length}/5 ステップ
                        </span>
                      </div>

                      {/* スタート */}
                      <div className="flex items-center mb-6">
                        <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center">
                          <i className="fas fa-play"></i>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-medium">配信開始</p>
                          <p className="text-xs text-gray-500">
                            {scenario.trigger === 'friend_add' && '友だち追加をトリガーに開始'}
                            {scenario.trigger === 'tag_add' && 'タグ付与をトリガーに開始'}
                            {scenario.trigger === 'specific_time' && '指定時刻に開始'}
                            {scenario.trigger === 'user_action' && 'アクションをトリガーに開始'}
                          </p>
                        </div>
                      </div>

                      {/* ステップカード */}
                      <div className="space-y-4 ml-6">
                        {scenario.steps.map((step, index) => (
                          <div key={step.id}>
                            {/* 接続線 */}
                            {index > 0 && (
                              <div className="flex items-center ml-0 -mt-4 mb-2">
                                <div className="w-0.5 h-8 bg-gray-300"></div>
                                <div className="ml-4 text-xs text-gray-500 bg-white px-2 py-1 rounded-full border border-gray-200">
                                  {step.delay.value === 0 ? 'すぐに' : `${step.delay.value}${step.delay.unit === 'minutes' ? '分' : step.delay.unit === 'hours' ? '時間' : '日'}後`}
                                </div>
                              </div>
                            )}

                            {/* ステップカード */}
                            <div
                              onClick={() => setActiveStep(step.id)}
                              className={`relative bg-white rounded-lg shadow-sm border-2 p-6 cursor-pointer transition-all ${
                                activeStep === step.id
                                  ? 'border-blue-500 shadow-lg'
                                  : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                              }`}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start">
                                  <div className="bg-blue-100 text-blue-600 rounded-full w-10 h-10 flex items-center justify-center font-medium">
                                    {index + 1}
                                  </div>
                                  <div className="ml-4">
                                    <h3 className="font-medium text-gray-900">{step.name}</h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                      {step.content ? step.content.substring(0, 50) + '...' : 'メッセージを入力してください'}
                                    </p>
                                    {step.conditions.length > 0 && (
                                      <div className="mt-2">
                                        <span className="inline-flex items-center text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                                          <i className="fas fa-code-branch mr-1"></i>
                                          条件分岐あり
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                                {scenario.steps.length > 1 && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      deleteStep(step.id)
                                    }}
                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                  >
                                    <i className="fas fa-trash"></i>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* ステップ追加ボタン */}
                        {scenario.steps.length < 5 && (
                          <button
                            onClick={addStep}
                            className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all flex items-center justify-center"
                          >
                            <i className="fas fa-plus-circle text-blue-500 mr-2"></i>
                            <span className="text-sm font-medium text-gray-700">ステップを追加</span>
                          </button>
                        )}
                      </div>

                      {/* エンド */}
                      <div className="flex items-center mt-6 ml-6">
                        <div className="w-0.5 h-8 bg-gray-300"></div>
                      </div>
                      <div className="flex items-center ml-6">
                        <div className="bg-gray-500 text-white rounded-full w-12 h-12 flex items-center justify-center">
                          <i className="fas fa-flag-checkered"></i>
                        </div>
                        <p className="ml-4 text-sm font-medium">配信完了</p>
                      </div>
                    </div>

                    {/* アクションボタン */}
                    <div className="mt-8 flex justify-between">
                      <button
                        onClick={() => setCurrentStep(1)}
                        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <i className="fas fa-arrow-left mr-2"></i>
                        基本設定に戻る
                      </button>
                      <div className="flex gap-3">
                        <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                          <i className="fas fa-save mr-2"></i>
                          下書き保存
                        </button>
                        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          <i className="fas fa-rocket mr-2"></i>
                          作成して配信開始
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 右側：ステップ詳細 */}
              {selectedStep && (
                <div className="w-1/2 bg-white border-l border-gray-200 overflow-y-auto">
                  <div className="p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">{selectedStep.name}</h2>

                    <div className="space-y-6">
                      {/* ステップ名 */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ステップ名
                        </label>
                        <input
                          type="text"
                          value={selectedStep.name}
                          onChange={(e) => updateStep(selectedStep.id, { name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      {/* 配信タイミング */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          配信タイミング
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            value={selectedStep.delay.value}
                            onChange={(e) => updateStep(selectedStep.id, {
                              delay: { ...selectedStep.delay, value: parseInt(e.target.value) || 0 }
                            })}
                            className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            min="0"
                          />
                          <select
                            value={selectedStep.delay.unit}
                            onChange={(e) => updateStep(selectedStep.id, {
                              delay: { ...selectedStep.delay, unit: e.target.value }
                            })}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="minutes">分後</option>
                            <option value="hours">時間後</option>
                            <option value="days">日後</option>
                          </select>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {scenario.steps.indexOf(selectedStep) === 0 ? 'トリガーから' : '前のステップから'}の待機時間
                        </p>
                      </div>

                      {/* メッセージ内容 */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          メッセージ内容
                        </label>
                        <div className="border border-gray-300 rounded-md overflow-hidden">
                          <div className="bg-gray-50 px-3 py-2 border-b border-gray-300">
                            <div className="flex items-center gap-3 text-xs">
                              <button className="text-gray-600 hover:text-gray-900">
                                <i className="fas fa-bold"></i>
                              </button>
                              <button className="text-gray-600 hover:text-gray-900">
                                <i className="fas fa-italic"></i>
                              </button>
                              <button className="text-gray-600 hover:text-gray-900">
                                <i className="fas fa-link"></i>
                              </button>
                              <div className="border-l border-gray-300 pl-3">
                                <button className="text-blue-600 hover:text-blue-700">
                                  {`{name}`} を挿入
                                </button>
                              </div>
                            </div>
                          </div>
                          <textarea
                            value={selectedStep.content}
                            onChange={(e) => updateStep(selectedStep.id, { content: e.target.value })}
                            className="w-full px-3 py-2 focus:outline-none"
                            rows={6}
                            placeholder="メッセージを入力..."
                          />
                        </div>
                      </div>

                      {/* 条件分岐 */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <label className="text-sm font-medium text-gray-700">条件分岐</label>
                          <button
                            onClick={() => {
                              setEditingStepId(selectedStep.id)
                              setShowConditionModal(true)
                            }}
                            className="text-sm text-blue-600 hover:text-blue-700"
                          >
                            <i className="fas fa-plus mr-1"></i>
                            追加
                          </button>
                        </div>

                        {selectedStep.conditions.length > 0 ? (
                          <div className="space-y-2">
                            {selectedStep.conditions.map((condition) => (
                              <div key={condition.id} className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center text-sm">
                                    <i className="fas fa-code-branch text-purple-500 mr-2"></i>
                                    <span>タグ条件による分岐</span>
                                  </div>
                                  <button className="text-gray-400 hover:text-red-500">
                                    <i className="fas fa-times"></i>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500 p-3 bg-gray-50 rounded-lg">
                            条件なし（全員に配信）
                          </p>
                        )}
                      </div>

                      {/* 追加アクション */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 block mb-3">追加アクション</label>
                        <div className="space-y-3">
                          <label className="flex items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                            <input type="checkbox" className="mr-3" />
                            <div>
                              <p className="text-sm font-medium">アクションボタン</p>
                              <p className="text-xs text-gray-500">URLへの誘導ボタンを追加</p>
                            </div>
                          </label>
                          <label className="flex items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                            <input type="checkbox" className="mr-3" />
                            <div>
                              <p className="text-sm font-medium">タグ付与</p>
                              <p className="text-xs text-gray-500">既読時に自動でタグを付与</p>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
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
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">対象タグを選択</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="p-4 max-h-96 overflow-y-auto">
          <div className="space-y-2">
            {availableTags.map(tag => (
              <label key={tag.id} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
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
                <div className="flex items-center flex-1">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: tag.color }} />
                  <span className="text-sm font-medium">{tag.name}</span>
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
  const [condition, setCondition] = useState({
    type: 'tag',
    operator: 'has',
    tagId: '',
    action: 'next'
  })

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-lg">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">条件分岐を設定</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {/* 条件タイプ */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                条件タイプ
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'tag', label: 'タグ', icon: 'fa-tag' },
                  { value: 'action', label: 'アクション', icon: 'fa-hand-pointer' },
                  { value: 'time', label: '時間', icon: 'fa-clock' }
                ].map(type => (
                  <label
                    key={type.value}
                    className={`p-3 border rounded-lg cursor-pointer text-center transition-all ${
                      condition.type === type.value
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      value={type.value}
                      checked={condition.type === type.value}
                      onChange={(e) => setCondition({...condition, type: e.target.value})}
                      className="sr-only"
                    />
                    <i className={`fas ${type.icon} text-lg mb-1 ${
                      condition.type === type.value ? 'text-blue-600' : 'text-gray-400'
                    }`}></i>
                    <p className="text-sm font-medium">{type.label}</p>
                  </label>
                ))}
              </div>
            </div>

            {/* 条件詳細 */}
            {condition.type === 'tag' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  タグ条件
                </label>
                <div className="flex items-center gap-2">
                  <select 
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={condition.operator}
                    onChange={(e) => setCondition({...condition, operator: e.target.value})}
                  >
                    <option value="has">持っている</option>
                    <option value="not_has">持っていない</option>
                  </select>
                  <select 
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={condition.tagId}
                    onChange={(e) => setCondition({...condition, tagId: e.target.value})}
                  >
                    <option value="">タグを選択</option>
                    <option value="1">VIP</option>
                    <option value="2">優良顧客</option>
                    <option value="3">新規顧客</option>
                  </select>
                </div>
              </div>
            )}

            {/* アクション */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                条件に一致した場合
              </label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={condition.action}
                onChange={(e) => setCondition({...condition, action: e.target.value})}
              >
                <option value="next">次のステップへ進む</option>
                <option value="skip">次のステップをスキップ</option>
                <option value="end">配信を終了</option>
              </select>
            </div>

            {/* プレビュー */}
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700">
                <i className="fas fa-info-circle mr-2"></i>
                「VIP」タグを持つユーザーは次のステップへ進みます
              </p>
            </div>
          </div>
        </div>
        <div className="p-4 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
            キャンセル
          </button>
          <button onClick={() => onSave(condition)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            設定
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateScenario