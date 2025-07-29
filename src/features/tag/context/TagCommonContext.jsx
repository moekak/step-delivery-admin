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
      const [successMessage, setSuccessMsg] = useState("") //タグ削除または編集成功
      const [createSuccessMsg, setCreateSuccessMsg] = useState("") //タグ作成または編集成功
      const [tags, setTags] = useState([]) //APIで取得したタグ一覧
      const [tagLength, setTagLength] = useState(0) //タグの文字数カウント
      const [descriptionLength, setDescriptionLength] = useState(0) //タグ説明の文字数カウント
      const [isTagEditSuccess, setIsTagEditSuccess] = useState(false) //タグ編集処理成功の有無
      const [isTagDeleteSuccess, setIsTagDeleteSuccess] = useState(false) //タグ削除処理成功の有無
      const [isTagFolderDeleteSuccess, setIsTagFolderDeleteSuccess] = useState(false) //タグフォルダ削除処理成功の有無

      const [showTagCreateModal, setShowTagCreateModal] = useState(false)
      const [showTagEditModal, setShowTagEditModal] = useState(false)
      const [showTagDeleteModal, setShowTagDeleteModal] = useState(false)
      const [showFolderDeleteModal, setShowFolderDeleteModal] = useState(false)
      const [selectedFolderName, setSelectedFolderName] = useState(false)
      const [originalTags, setOriginalTags] = useState([])
      const [isAllData, setIsAllData] = useState(
            tagFolder.reduce((acc, current) => {
                  acc[current.id] = false;
                  return acc;

            }, {})
      )


      const [totalTagsCount, setTotalTagsCount] = useState(0)


      const colorOptions = [
            '#059669', // 緑 - 成功・新規
            '#2563eb', // 青 - 情報・標準
            '#dc2626', // 赤 - 重要・警告
            '#7c3aed', // 紫 - 特別
            '#ea580c', // オレンジ - 注意
            '#6b7280', // グレー - 無効・休眠
      ]

      const value = {
            colorOptions, tagFolder, setTagFolder, sendingTagData, setSendingTagData,errors, setErrors, successMessage, setSuccessMsg, tags, setTags,selectedTagId, setSelectedTagId, deleteTag, setDeleteTag,
            tagLength, setTagLength, descriptionLength, setDescriptionLength, isTagEditSuccess, setIsTagEditSuccess,isTagDeleteSuccess, setIsTagDeleteSuccess,
            isTagFolderDeleteSuccess, setIsTagFolderDeleteSuccess, createSuccessMsg, setCreateSuccessMsg,showTagEditModal, setShowTagEditModal, showTagDeleteModal,showFolderDeleteModal,
            setShowFolderDeleteModal, setShowTagDeleteModal, selectedFolderName,setSelectedFolderName, showTagCreateModal, setShowTagCreateModal,totalTagsCount, setTotalTagsCount,
            originalTags, setOriginalTags, isAllData, setIsAllData
      }

      return (
            <TagCommonContext.Provider value={value}>
                  {children}
            </TagCommonContext.Provider>
      )
}