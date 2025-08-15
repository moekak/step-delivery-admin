import  { useState } from 'react';
import { useInflowActionSearchContext } from '../../context/InflowActionSearchContext';
import { useInflowActionContext } from '../../context/InflowActionContext';

function InflowActionSearch() {
      const [searchType, setSearchType] = useState('name');
      const [searchTags, setSearchTags] = useState([]);
      const [inputValue, setInputValue] = useState('');
      const {searchOptions, setSearchData,filterByName, filterByCode, filterByTag,setIsSearching } = useInflowActionSearchContext()
      const {setInflowActionsData, originalInflowActionsData} = useInflowActionContext()

      // タグを追加
      const addSearchTag = () => {
            if (inputValue.trim() && !searchTags.includes(inputValue.trim())) {
                  const newTags = [...searchTags, inputValue.trim()];
                  setSearchTags(newTags);
                  setInputValue('');
                  // // 検索実行
                  handleSearch(newTags);
            }
      };

      // Enterキーでタグ追加
      const handleKeyPress = (e) => {
            if (e.key === 'Enter') {
                  e.preventDefault();
                  addSearchTag();
            } else if (e.key === ',' && inputValue.trim()) {
                  e.preventDefault();
                  addSearchTag();
            }
      };

      // タグを削除
      const removeSearchTag = (tagToRemove) => {
            const newTags = searchTags.filter(tag => tag !== tagToRemove);
            setSearchTags(newTags);
            handleSearch(newTags);
      };

      // 検索実行
      const handleSearch = (tags = searchTags) => {
            setIsSearching(true)
            const searchData = {
                  type: searchType,
                  values: tags,
            };
            setSearchData(searchData);

            const filteredData = searchData.type === "name" ? filterByName(searchData) : searchData.type === "code" ? filterByCode(searchData) : searchData.type === "tag" ? filterByTag(searchData) : ""
            setInflowActionsData(filteredData)
            
      };

      // 検索タイプ変更時
      const handleSearchTypeChange = (newType) => {
            setSearchType(newType);
            // タグをクリア
            setSearchTags([]);
            setInputValue('');
            setSearchData({ type: newType, values: []});
      };

      // 全てクリア
      const clearAll = () => {
            setSearchTags([]);
            setInputValue('');
            setSearchData({ type: searchType, values: []});
            setInflowActionsData(originalInflowActionsData)
      };

      return (
            <div className="mb-6">
                  {/* 検索タイプ選択 */}
                  <div className="mb-3">
                        <div className="flex flex-wrap gap-2">
                              {searchOptions.map(option => (
                                    <button
                                          key={option.value}
                                          onClick={() => {
                                                handleSearchTypeChange(option.value)
                                                setInflowActionsData(originalInflowActionsData)
                                          }}
                                          className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                                                searchType === option.value
                                                      ? 'bg-blue-500 text-white border-blue-500'
                                                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                          }`}
                                    >
                                          {option.label}
                                    </button>
                              ))}
                        </div>
                  </div>

                  {/* 検索入力フィールドと検索ボタン */}
                  <div className="flex gap-2">
                        <div className="relative flex-1">
                              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                              <input
                                    type="text"
                                    placeholder={`${searchOptions.find(opt => opt.value === searchType)?.label}を入力... (複数の場合はカンマ区切りまたはEnterで追加)`}
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-full pl-10 pr-20 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                              />
                              {inputValue && (
                                    <button
                                          onClick={addSearchTag}
                                          className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600"
                                    >
                                          追加
                                    </button>
                              )}
                        </div>
                        <button
                              onClick={() => handleSearch()}
                              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors flex items-center gap-2"
                        >
                              <i className="fas fa-search"></i>
                              検索
                        </button>
                  </div>

                  {/* 検索タグ表示 */}
                  {searchTags.length > 0 && (
                        <div className="mt-3">
                              <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-sm text-gray-600">検索中:</span>
                                    {searchTags.map((tag, index) => (
                                          <span
                                                key={index}
                                                className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                                          >
                                                {tag}
                                                <button
                                                      onClick={() => removeSearchTag(tag)}
                                                      className="ml-1 text-blue-600 hover:text-blue-800"
                                                >
                                                      <i className="fas fa-times text-xs"></i>
                                                </button>
                                          </span>
                                    ))}
                                    <button
                                          onClick={clearAll}
                                          className="text-xs text-gray-500 hover:text-gray-700 underline"
                                    >
                                          すべてクリア
                                    </button>
                              </div>
                        </div>
                  )}


            </div>
      );
}

export default InflowActionSearch;