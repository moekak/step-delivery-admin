import { createContext, useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { useInflowActionContext } from "./InflowActionContext";

// Contextの作成
export const InflowActionSearchContext = createContext();

// カスタムフックの作成
export const useInflowActionSearchContext = () => {
      const context = useContext(InflowActionSearchContext);
      if (context === undefined) {
            throw new Error('InflowActionSearchContext must be used within an InflowActionSearchProvider');
      }
      return context;
};

// Providerコンポーネントの作成
export const InflowActionSearchProvider = ({ children }) => {
      const [searchData, setSearchData] = useState({ type: 'name', values: []});
      const {originalInflowActionsData} = useInflowActionContext()
      const [isSearching, setIsSearching] = useState(false)

      // 検索タイプのオプション
      const searchOptions = [
                  { value: 'name', label: 'アクション名' },
                  { value: 'code', label: '広告コード' },
                  { value: 'tag', label: 'タグ' }
            ]

      
            const filterByName = (searchData)=>{
                  return Object.entries(originalInflowActionsData).reduce((acc, [folderName, inflows]) => {
                        acc[folderName] = inflows.map(inflow => {
                              return {
                                    ...inflow,
                                    inflow_actions: inflow.inflow_actions.filter(action =>
                                          searchData.values.some(keyword =>
                                                action.action_name.toLowerCase().includes(keyword.toLowerCase())
                                          )
                                    )
                              };
                        });
                        return acc;
                  }, {});
            } 

            const filterByCode = (searchData)=>{
                  return Object.entries(originalInflowActionsData).reduce((acc, [folderName, inflows]) => {
                        acc[folderName] = inflows.map(inflow => {
                              return {
                                    ...inflow,
                                    inflow_actions: inflow.inflow_actions.filter(action =>
                                          searchData.values.some(keyword =>
                                                action.ad_code.toLowerCase().includes(keyword.toLowerCase())
                                          )
                                    )
                              };
                        });
                        return acc;
                  }, {});
            }

            const filterByTag = (searchData) => {
                  return Object.entries(originalInflowActionsData).reduce((acc, [folderName, inflows]) => {
                        acc[folderName] = inflows.map(inflow => {
                              const filteredActions = inflow.inflow_actions.filter(action =>
                                    action.inflow_action_tags.some(tag =>
                                          searchData.values.some(keyword =>
                                                tag.tag.tag_name.toLowerCase().includes(keyword.toLowerCase())
                                          )
                                    )
                              );

                              return {
                                    ...inflow,
                                    inflow_actions: filteredActions
                              };
                        }).filter(inflow => inflow.inflow_actions.length > 0); // アクションがないものは除外

                        return acc;
                  }, {});
            };



      const value = {
            searchOptions,
            searchData,
            setSearchData,
            filterByName,
            filterByCode,
            filterByTag,
            isSearching,
            setIsSearching
      };

  // Providerを使用する際に、正しいコンテキストを使用する
      return (
            <InflowActionSearchContext.Provider value={value}>
                  {children}
            </InflowActionSearchContext.Provider>
      );
};
