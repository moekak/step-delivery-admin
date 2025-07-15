import React, { useState, useEffect } from 'react'

// アニメーション用のキャラクター
function WelcomeCharacter({ message }) {
  return (
    <div className="flex items-center justify-center mb-6">
      <div className="relative">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center animate-bounce">
          <i className="fas fa-robot text-white text-4xl"></i>
        </div>
        {message && (
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap">
            {message}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-gray-800"></div>
          </div>
        )}
      </div>
    </div>
  )
}

// プログレスバー
function ProgressBar({ currentStep, totalSteps }) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">進捗状況</span>
        <span className="text-sm font-medium text-gray-700">{currentStep}/{totalSteps}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        >
          <div className="h-full bg-white/20 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

// シナリオ作成ページ
function CreateStep() {
  const [currentStep, setCurrentStep] = useState(0) // 0: ウェルカム, 1: 名前, 2: トリガー, 3: 対象, 4: メッセージ作成
  const [scenario, setScenario] = useState({
    name: '',
    trigger: '',
    targetType: 'all', // all, tags
    targetTags: [],
    steps: []
  })
  
  const [activeMessageStep, setActiveMessageStep] = useState(0)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [helperMessage, setHelperMessage] = useState('')

  // ヘルパーメッセージ
  useEffect(() => {
    const messages = {
      0: 'こんにちは！一緒にシナリオを作りましょう！',
      1: 'まずはシナリオに名前をつけましょう',
      2: 'いつメッセージを送りますか？',
      3: '誰に送りますか？',
      4: 'メッセージを作成しましょう！'
    }
    setHelperMessage(messages[currentStep] || '')
  }, [currentStep])

  // ダミータグ
  const availableTags = [
    { id: 1, name: 'VIP', color: '#7c3aed', icon: '👑', count: 234 },
    { id: 2, name: '優良顧客', color: '#2563eb', icon: '⭐', count: 156 },
    { id: 3, name: '新規顧客', color: '#059669', icon: '🆕', count: 89 },
    { id: 4, name: 'リピーター', color: '#ea580c', icon: '🔄', count: 201 },
    { id: 5, name: '休眠顧客', color: '#6b7280', icon: '😴', count: 45 },
    { id: 6, name: '東京', color: '#06b6d4', icon: '🗼', count: 123 }
  ]

  // メッセージテンプレート
  const messageTemplates = [
    { id: 1, name: 'シンプル挨拶', icon: '👋', content: 'こんにちは！{name}さん\n\n友だち追加ありがとうございます！' },
    { id: 2, name: 'クーポン付き', icon: '🎁', content: '{name}さん、特別クーポンをプレゼント！\n\n【10%OFFコード】\nWELCOME10' },
    { id: 3, name: '自己紹介', icon: '🏢', content: 'はじめまして！\n\n私たちは〇〇を提供しています。\n何かお困りのことがあればお気軽にご相談ください！' }
  ]

  // メッセージステップ追加
  const addMessageStep = () => {
    if (scenario.steps.length >= 5) return
    
    const newStep = {
      id: Date.now(),
      content: '',
      delay: { value: 1, unit: 'days' },
      buttons: []
    }
    
    setScenario({
      ...scenario,
      steps: [...scenario.steps, newStep]
    })
    setActiveMessageStep(scenario.steps.length)
  }

  // 初期ステップ作成
  useEffect(() => {
    if (currentStep === 4 && scenario.steps.length === 0) {
      addMessageStep()
    }
  }, [currentStep])

  const currentMessageStep = scenario.steps[activeMessageStep]

  // 絵文字リスト
  const emojis = ['😊', '😍', '🎉', '👍', '💕', '🌟', '✨', '🎁', '🙏', '😄', '🥰', '🎊']

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* ヘッダー */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button className="mr-4 text-gray-600 hover:text-gray-900 p-2 hover:bg-gray-100 rounded-lg transition-all">
                <i className="fas fa-arrow-left"></i>
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">シナリオ作成</h1>
                <p className="text-sm text-gray-500">ステップ {currentStep > 0 ? currentStep : 1} / 5</p>
              </div>
            </div>
            
            {currentStep > 0 && (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setShowPreview(true)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
                >
                  <i className="fas fa-eye mr-2"></i>
                  プレビュー
                </button>
                <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-all">
                  <i className="fas fa-save mr-2"></i>
                  保存
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {currentStep > 0 && <ProgressBar currentStep={currentStep} totalSteps={5} />}
        
        {/* ステップ0: ウェルカム */}
        {currentStep === 0 && (
          <div className="text-center py-12">
            <WelcomeCharacter message={helperMessage} />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              LINE配信シナリオを作成しましょう！
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              たった5ステップで、自動配信の設定が完了します
            </p>
            
            <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-magic text-blue-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">かんたん設定</h3>
                <p className="text-sm text-gray-600">質問に答えるだけで完成</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-robot text-purple-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">AIがサポート</h3>
                <p className="text-sm text-gray-600">最適な配信をご提案</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-chart-line text-green-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">効果的な配信</h3>
                <p className="text-sm text-gray-600">開封率UP間違いなし</p>
              </div>
            </div>
            
            <button
              onClick={() => setCurrentStep(1)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all"
            >
              始めましょう！
              <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        )}

        {/* ステップ1: シナリオ名 */}
        {currentStep === 1 && (
          <div className="max-w-2xl mx-auto">
            <WelcomeCharacter message={helperMessage} />
            
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                シナリオの名前を決めましょう
              </h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  わかりやすい名前をつけてください
                </label>
                <input
                  type="text"
                  value={scenario.name}
                  onChange={(e) => setScenario({...scenario, name: e.target.value})}
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  placeholder="例：新規友だち向けウェルカムメッセージ"
                />
              </div>
              
              <div className="mb-8">
                <p className="text-sm font-medium text-gray-700 mb-3">人気の名前：</p>
                <div className="flex flex-wrap gap-2">
                  {['ウェルカムメッセージ', '購入お礼メッセージ', 'フォローアップ配信'].map(name => (
                    <button
                      key={name}
                      onClick={() => setScenario({...scenario, name})}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-all"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentStep(0)}
                  className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-all"
                >
                  <i className="fas fa-arrow-left mr-2"></i>
                  戻る
                </button>
                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={!scenario.name}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    scenario.name
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  次へ
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ステップ2: トリガー選択 */}
        {currentStep === 2 && (
          <div className="max-w-3xl mx-auto">
            <WelcomeCharacter message={helperMessage} />
            
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                配信タイミングを選びましょう
              </h2>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { 
                    value: 'friend_add', 
                    title: '友だち追加時', 
                    icon: '👋', 
                    description: '新しい友だちに自動でメッセージ',
                    color: 'from-green-500 to-emerald-600'
                  },
                  { 
                    value: 'tag_add', 
                    title: 'タグ付与時', 
                    icon: '🏷️', 
                    description: '特定のタグが付いたら配信',
                    color: 'from-blue-500 to-indigo-600'
                  },
                  { 
                    value: 'schedule', 
                    title: 'スケジュール配信', 
                    icon: '📅', 
                    description: '決まった日時に配信',
                    color: 'from-purple-500 to-pink-600'
                  },
                  { 
                    value: 'action', 
                    title: 'アクション配信', 
                    icon: '🎯', 
                    description: 'ボタンクリックなどで配信',
                    color: 'from-orange-500 to-red-600'
                  }
                ].map(trigger => (
                  <button
                    key={trigger.value}
                    onClick={() => setScenario({...scenario, trigger: trigger.value})}
                    className={`relative p-6 rounded-2xl border-2 transition-all ${
                      scenario.trigger === trigger.value
                        ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                    }`}
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${trigger.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                      <span className="text-3xl">{trigger.icon}</span>
                    </div>
                    <h3 className="font-bold text-lg mb-2">{trigger.title}</h3>
                    <p className="text-sm text-gray-600">{trigger.description}</p>
                    {scenario.trigger === trigger.value && (
                      <div className="absolute top-4 right-4">
                        <i className="fas fa-check-circle text-blue-500 text-xl"></i>
                      </div>
                    )}
                  </button>
                ))}
              </div>
              
              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-all"
                >
                  <i className="fas fa-arrow-left mr-2"></i>
                  戻る
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  disabled={!scenario.trigger}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    scenario.trigger
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  次へ
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ステップ3: 対象選択 */}
        {currentStep === 3 && (
          <div className="max-w-3xl mx-auto">
            <WelcomeCharacter message={helperMessage} />
            
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                誰に送りますか？
              </h2>
              
              {/* 対象タイプ選択 */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                  onClick={() => setScenario({...scenario, targetType: 'all'})}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    scenario.targetType === 'all'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <i className="fas fa-users text-2xl mb-2"></i>
                  <p className="font-semibold">全員に送る</p>
                </button>
                <button
                  onClick={() => setScenario({...scenario, targetType: 'tags'})}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    scenario.targetType === 'tags'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <i className="fas fa-tags text-2xl mb-2"></i>
                  <p className="font-semibold">タグで絞り込む</p>
                </button>
              </div>
              
              {/* タグ選択 */}
              {scenario.targetType === 'tags' && (
                <div className="mb-8">
                  <p className="text-sm font-medium text-gray-700 mb-3">タグを選択：</p>
                  <div className="grid grid-cols-2 gap-3">
                    {availableTags.map(tag => (
                      <label
                        key={tag.id}
                        className={`flex items-center p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          scenario.targetTags.includes(tag.id)
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={scenario.targetTags.includes(tag.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setScenario({...scenario, targetTags: [...scenario.targetTags, tag.id]})
                            } else {
                              setScenario({...scenario, targetTags: scenario.targetTags.filter(id => id !== tag.id)})
                            }
                          }}
                          className="sr-only"
                        />
                        <span className="text-2xl mr-3">{tag.icon}</span>
                        <div className="flex-1">
                          <p className="font-semibold">{tag.name}</p>
                          <p className="text-xs text-gray-500">{tag.count}人</p>
                        </div>
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: tag.color }}
                        />
                      </label>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-all"
                >
                  <i className="fas fa-arrow-left mr-2"></i>
                  戻る
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all"
                >
                  次へ
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ステップ4: メッセージ作成 */}
        {currentStep === 4 && (
          <div>
            <WelcomeCharacter message={helperMessage} />
            
            <div className="grid grid-cols-3 gap-6">
              {/* 左側：メッセージステップ */}
              <div className="col-span-1">
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="font-bold text-lg mb-4">メッセージの流れ</h3>
                  
                  <div className="space-y-3">
                    {scenario.steps.map((step, index) => (
                      <button
                        key={step.id}
                        onClick={() => setActiveMessageStep(index)}
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                          activeMessageStep === index
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold mr-3">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-semibold">メッセージ{index + 1}</p>
                            <p className="text-xs text-gray-500">
                              {index === 0 ? 'すぐに送信' : `${step.delay.value}${step.delay.unit === 'days' ? '日' : '時間'}後`}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                    
                    {scenario.steps.length < 5 && (
                      <button
                        onClick={addMessageStep}
                        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all"
                      >
                        <i className="fas fa-plus text-blue-500 mr-2"></i>
                        メッセージを追加
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* 中央：メッセージエディタ */}
              <div className="col-span-2">
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg">メッセージ{activeMessageStep + 1}を編集</h3>
                    {activeMessageStep > 0 && (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={currentMessageStep?.delay.value || 1}
                          onChange={(e) => {
                            const newSteps = [...scenario.steps]
                            newSteps[activeMessageStep].delay.value = parseInt(e.target.value) || 1
                            setScenario({...scenario, steps: newSteps})
                          }}
                          className="w-16 px-2 py-1 border rounded-lg"
                          min="1"
                        />
                        <select
                          value={currentMessageStep?.delay.unit || 'days'}
                          onChange={(e) => {
                            const newSteps = [...scenario.steps]
                            newSteps[activeMessageStep].delay.unit = e.target.value
                            setScenario({...scenario, steps: newSteps})
                          }}
                          className="px-2 py-1 border rounded-lg"
                        >
                          <option value="hours">時間後</option>
                          <option value="days">日後</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* テンプレート */}
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">テンプレートから選ぶ：</p>
                    <div className="grid grid-cols-3 gap-2">
                      {messageTemplates.map(template => (
                        <button
                          key={template.id}
                          onClick={() => {
                            const newSteps = [...scenario.steps]
                            newSteps[activeMessageStep].content = template.content
                            setScenario({...scenario, steps: newSteps})
                          }}
                          className="p-3 border rounded-xl hover:bg-gray-50 transition-all"
                        >
                          <span className="text-2xl">{template.icon}</span>
                          <p className="text-xs mt-1">{template.name}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* メッセージ入力 */}
                  <div className="mb-4">
                    <div className="border-2 border-gray-200 rounded-xl overflow-hidden focus-within:border-blue-500 transition-all">
                      <div className="bg-gray-50 px-4 py-2 border-b flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button className="text-gray-600 hover:text-gray-900">
                            <i className="fas fa-bold"></i>
                          </button>
                          <button className="text-gray-600 hover:text-gray-900">
                            <i className="fas fa-italic"></i>
                          </button>
                          <button 
                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                            className="text-gray-600 hover:text-gray-900"
                          >
                            <i className="fas fa-smile"></i>
                          </button>
                        </div>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          <i className="fas fa-user mr-1"></i>
                          {`{name}`}を挿入
                        </button>
                      </div>
                      
                      {showEmojiPicker && (
                        <div className="px-4 py-2 bg-gray-50 border-b">
                          <div className="flex flex-wrap gap-2">
                            {emojis.map(emoji => (
                              <button
                                key={emoji}
                                onClick={() => {
                                  const newSteps = [...scenario.steps]
                                  newSteps[activeMessageStep].content = (newSteps[activeMessageStep].content || '') + emoji
                                  setScenario({...scenario, steps: newSteps})
                                }}
                                className="text-2xl hover:bg-gray-200 p-1 rounded"
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <textarea
                        value={currentMessageStep?.content || ''}
                        onChange={(e) => {
                          const newSteps = [...scenario.steps]
                          newSteps[activeMessageStep].content = e.target.value
                          setScenario({...scenario, steps: newSteps})
                        }}
                        className="w-full px-4 py-3 focus:outline-none"
                        rows={8}
                        placeholder="メッセージを入力してください..."
                      />
                    </div>
                  </div>

                  {/* アクションボタン */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-gray-700">アクションボタン</p>
                      <button className="text-sm text-blue-600 hover:text-blue-700">
                        <i className="fas fa-plus mr-1"></i>
                        追加
                      </button>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-xl text-center text-gray-500">
                      <i className="fas fa-mouse-pointer text-2xl mb-2"></i>
                      <p className="text-sm">ボタンを追加して、ユーザーのアクションを促しましょう</p>
                    </div>
                  </div>
                </div>

                {/* 完了ボタン */}
                <div className="mt-6 flex justify-between">
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-3 text-gray-600 hover:text-gray-900 transition-all"
                  >
                    <i className="fas fa-arrow-left mr-2"></i>
                    戻る
                  </button>
                  <button 
                    onClick={() => setCurrentStep(5)}
                    className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
                  >
                    <i className="fas fa-check mr-2"></i>
                    完成！配信を開始する
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ステップ5: 完了 */}
        {currentStep === 5 && (
          <div className="text-center py-12">
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <i className="fas fa-check text-white text-5xl"></i>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              おめでとうございます！🎉
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              シナリオ「{scenario.name}」の作成が完了しました
            </p>
            
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto mb-8">
              <h3 className="font-bold text-lg mb-4">設定内容</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-gray-600">配信タイミング</span>
                  <span className="font-medium">
                    {scenario.trigger === 'friend_add' && '友だち追加時'}
                    {scenario.trigger === 'tag_add' && 'タグ付与時'}
                    {scenario.trigger === 'schedule' && 'スケジュール配信'}
                    {scenario.trigger === 'action' && 'アクション配信'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-gray-600">対象</span>
                  <span className="font-medium">
                    {scenario.targetType === 'all' ? '全員' : `${scenario.targetTags.length}個のタグ`}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600">メッセージ数</span>
                  <span className="font-medium">{scenario.steps.length}通</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center gap-4">
              <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all">
                <i className="fas fa-list mr-2"></i>
                シナリオ一覧へ
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                <i className="fas fa-plus mr-2"></i>
                新しいシナリオを作成
              </button>
            </div>
          </div>
        )}
      </div>

      {/* プレビューモーダル */}
      {showPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">プレビュー</h3>
              <button 
                onClick={() => setShowPreview(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="bg-gray-100 rounded-xl p-4">
              <div className="bg-white rounded-lg p-3 mb-2">
                <p className="text-sm whitespace-pre-wrap">
                  {scenario.steps[0]?.content || 'メッセージがありません'}
                </p>
              </div>
              <p className="text-xs text-gray-500 text-center">
                {scenario.name}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CreateStep