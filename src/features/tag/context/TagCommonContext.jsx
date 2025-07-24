import { createContext, useContext, useState } from "react";

export const TagCommonContext = createContext()

export const useTagCommonContext = ()=>{
      const context = useContext(TagCommonContext);
      if (context === undefined) {
            throw new Error('TagCommonContext must be used within an TagCommonProvider');
      }
      return context;
}

export const TagCommonProvider = ({children}) =>{
      const [selectedTagId, setSelectedTagId] = useState("")
      const [tagFolder, setTagFolder] = useState([]) // APIで取得したタグフォルダ一覧
      const [sendingTagData, setSendingTagData] = useState([]) //作成または編集するタグデータ
      const [deleteTag, setDeleteTag] = useState([]) //削除するタグデータ
      const [errors, setErrors] = useState([]) //タグ作成または編集エラー
      const [successMsg, setSuccessMsg] = useState("") //タグ作成または編集成功
      const [tags, setTags] = useState([]) //APIで取得したタグ一覧

      const colorOptions = [
            '#059669', // 緑 - 成功・新規
            '#2563eb', // 青 - 情報・標準
            '#dc2626', // 赤 - 重要・警告
            '#7c3aed', // 紫 - 特別
            '#ea580c', // オレンジ - 注意
            '#6b7280', // グレー - 無効・休眠
      ]



      const value = {
            colorOptions, tagFolder, setTagFolder, sendingTagData, setSendingTagData,errors, setErrors, successMsg, setSuccessMsg, tags, setTags,selectedTagId, setSelectedTagId, deleteTag, setDeleteTag
      }

      return (
            <TagCommonContext.Provider value={value}>
                  {children}
            </TagCommonContext.Provider>
      )
}