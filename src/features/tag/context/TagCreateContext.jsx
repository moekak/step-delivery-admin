import { createContext, useContext, useState } from "react";

export const TagCreateContext = createContext()

export const useTagCreateContext = ()=>{
      const context = useContext(TagCreateContext);
      if (context === undefined) {
            throw new Error('TagCreateContext must be used within an TagCreateProvider');
      }
      return context;
}

export const TagCreateProvider = ({children}) =>{
      const colorOptions = [
            '#059669', // 緑 - 成功・新規
            '#2563eb', // 青 - 情報・標準
            '#dc2626', // 赤 - 重要・警告
            '#7c3aed', // 紫 - 特別
            '#ea580c', // オレンジ - 注意
            '#6b7280', // グレー - 無効・休眠
      ]

      const [tagData, setTagData] = useState({
            name: "",
            color: "",
            description: "",
      })

      const [folders, setFolders] = useState([])


      const value = {
            tagData, setTagData, colorOptions, folders, setFolders
      }

      return (
            <TagCreateContext.Provider value={value}>
                  {children}
            </TagCreateContext.Provider>
      )
}