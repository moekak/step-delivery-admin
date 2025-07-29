import { useEffect, useState } from 'react';
import { useTagFetch } from '../../tag/hook/useTagFetch';
import { useTagCommonContext } from '../../tag/context/TagCommonContext';
import { useUserSearchContext } from '../context/UserSearchContext';

const SearchFilterUI = () => {
      const {resultsCount, clearAllFilters, filterUser, searchQuery, setSearchQuery, showFilters, setShowFilters, sortBy, setSortBy, selectedTags, setSelectedTags, dateRange, setDateRange, activityStatus, setActivityStatus, adCode,setAdcode} = useUserSearchContext()
      const [isPending, setIsPending] = useState(false);
      const {mutate} = useTagFetch()
      const {tags}  = useTagCommonContext()

      useEffect(()=>{
            mutate()
      }, [])

      useEffect(()=>{
            filterUser()
      }, [searchQuery, selectedTags, adCode, activityStatus, dateRange])

      const hasActiveFilters = selectedTags.length > 0 || dateRange !== 'all' || activityStatus !== 'all' || adCode !== 'all';

      return (
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
                  {/* メイン検索バー */}
                  <div className="flex items-center gap-3 mb-4">
                        {isPending ? (
                              <>
                                    <div className="flex-1">
                                          <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                                    </div>
                                    <div className="w-24 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                                    <div className="w-32 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                              </>
                        ) : (
                              <>
                                    {/* 検索入力 */}
                                    <div className="flex-1 relative">
                                          <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                          <input
                                                type="text"
                                                placeholder="名前、ID、LINE IDで検索..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                          />
                                          {searchQuery && (
                                                <button
                                                      onClick={() => setSearchQuery('')}
                                                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                                >
                                                      <i className="fas fa-times"></i>
                                                </button>
                                          )}
                                    </div>

                                    {/* フィルターボタン */}
                                    <button
                                          onClick={() => setShowFilters(!showFilters)}
                                          className={`px-4 py-2.5 border rounded-lg flex items-center gap-2 transition-colors ${
                                          showFilters || hasActiveFilters
                                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                                : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                                          }`}
                                    >
                                          <i className="fas fa-filter"></i>
                                          フィルター
                                          {hasActiveFilters && (
                                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full ml-1">
                                                      {selectedTags.length + (dateRange !== 'all' ? 1 : 0) + (activityStatus !== 'all' ? 1 : 0) + (adCode !== 'all' ? 1 : 0)}
                                                </span>
                                          )}
                                    </button>

                                    {/* ソート */}
                                    <select
                                          value={sortBy}
                                          onChange={(e) => setSortBy(e.target.value)}
                                          className="px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 bg-white"
                                    >
                                          <option value="lastActive">最新アクセス順</option>
                                          <option value="created">登録日順</option>
                                          <option value="name">名前順</option>
                                          <option value="messages">メッセージ数順</option>
                                          <option value="tags">タグ数順</option>
                                    </select>

                                    {/* エクスポートボタン */}
                                    <button className="px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2">
                                          <i className="fas fa-download"></i>
                                          <span className="hidden sm:inline">エクスポート</span>
                                    </button>
                              </>
                        )}
                  </div>

                  {/* フィルター詳細パネル */}
                  {showFilters && !isPending && (
                        <div className="border-t border-gray-200 pt-4 space-y-4">
                              {/* タグフィルター */}
                              <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">タグ</label>
                                    <div className="flex flex-wrap gap-2">
                                    {tags.map(tag => (
                                          <button
                                                key={tag.id}
                                                onClick={() => {
                                                      setSelectedTags(prev => prev.includes(tag.id) ? prev.filter(id => id !== tag.id) : [...prev, tag.id]);
                                                }}
                                                className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-colors border-2 ${selectedTags.includes(tag.id) ? 'border-opacity-100 font-semibold' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-transparent'}`}
                                                style={{
                                                      backgroundColor: selectedTags.includes(tag.id) ? `${tag.tag_color}20` : undefined,
                                                      borderColor: selectedTags.includes(tag.id) ? tag.tag_color : undefined,
                                                      color: selectedTags.includes(tag.id) ? tag.tag_color : undefined
                                                }}
                                          >
                                                <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: tag.tag_color }}/>
                                                {tag.tag_name}
                                                {selectedTags.includes(tag.id) && (
                                                      <i className="fas fa-check ml-2 text-xs"></i>
                                                )}
                                          </button>
                                    ))}
                                    </div>
                              </div>

                              {/* その他のフィルター */}
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {/* 登録期間 */}
                                    <div>
                                          <label className="block text-sm font-medium text-gray-700 mb-2">登録期間</label>
                                          <select
                                                value={dateRange}
                                                onChange={(e) => setDateRange(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                          >
                                                <option value="all">すべて</option>
                                                <option value="today">今日</option>
                                                <option value="week">1週間以内</option>
                                                <option value="month">1ヶ月以内</option>
                                                <option value="3months">3ヶ月以内</option>
                                                <option value="year">1年以内</option>
                                          </select>
                                    </div>

                                    {/* アクティブ状況 */}
                                    <div>
                                          <label className="block text-sm font-medium text-gray-700 mb-2">アクティブ状況</label>
                                          <select
                                                value={activityStatus}
                                                onChange={(e) => setActivityStatus(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                          >
                                                <option value="all">すべて</option>
                                                <option value="active">アクティブ</option>
                                                <option value="inactive_week">1週間非アクティブ</option>
                                                <option value="inactive_month">1ヶ月非アクティブ</option>
                                                <option value="inactive_long">長期非アクティブ</option>
                                          </select>
                                    </div>

                                    {/* メッセージ数 */}
                                    <div>
                                          <label className="block text-sm font-medium text-gray-700 mb-2">広告コード</label>
                                          <select
                                                value={adCode}
                                                onChange={(e) => setAdcode(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                >
                                                <option value="all">すべて</option>
                                                <option value="aa001">aa001</option>
                                                <option value="aa002">aa002</option>
                                                <option value="aa003">aa003</option>
                                                <option value="aa004">aa004</option>
                                          </select>
                                    </div>
                              </div>

                              {/* フィルタークリア */}
                              <div className="flex justify-between items-center pt-2">
                                    <button
                                          onClick={clearAllFilters}
                                          className="text-sm text-gray-600 hover:text-gray-800 flex items-center gap-1"
                                          disabled={!hasActiveFilters}
                                    >
                                    <i className="fas fa-times"></i>
                                    すべてクリア
                                    </button>
                                    <div className="text-sm text-gray-500">
                                          検索結果: {resultsCount}件
                                    </div>
                              </div>
                        </div>
                  )}

                  {/* アクティブフィルターの表示 */}
                  {hasActiveFilters && !showFilters && (
                        <div className="flex flex-wrap gap-2 mt-3">
                              {selectedTags.map(tagId => {
                                    const tag = tags.find(t => t.id === tagId);
                                    return (
                                          <span
                                                key={tagId}
                                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white"
                                                style={{ backgroundColor: tag.color }}
                                          >
                                                {tag.name}
                                                <button
                                                      onClick={() => setSelectedTags(prev => prev.filter(id => id !== tagId))}
                                                      className="ml-1 text-white/80 hover:text-white"
                                                >
                                                      ×
                                                </button>
                                          </span>
                                    );
                              })}
                              {dateRange !== 'all' && (
                                    <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                          期間フィルター
                                          <button
                                                onClick={() => setDateRange('all')}
                                                className="ml-1 text-blue-600 hover:text-blue-800"
                                          >
                                          ×
                                          </button>
                                    </span>
                              )}
                        </div>
                  )}
            </div>
      );
};

export default SearchFilterUI;