import { createContext, useContext, useState } from "react";
import { useCommonContext } from "../../../context/CommonContext";

export const TagCommonContext = createContext()

export const useTagCommonContext = ()=>{
      const context = useContext(TagCommonContext);
      if (context === undefined) {
            throw new Error('TagCommonContext must be used within an TagCommonProvider');
      }
      return context;
}

export const TagCommonProvider = ({children}) =>{
      const {resetState } = useCommonContext()
      const [selectedTagId, setSelectedTagId] = useState("") //操作したいタグIDを格納
      const [tagFolder, setTagFolder] = useState([]) // APIで取得したタグフォルダ一覧
      const [sendingTagData, setSendingTagData] = useState([]) //タグ作成または編集するタグデータ
      const [deleteTag, setDeleteTag] = useState([]) //削除するタグデータ
      const [tags, setTags] = useState([]) //APIで取得したタグ一覧
      const [tagLength, setTagLength] = useState(0) //タグの文字数カウント
      const [descriptionLength, setDescriptionLength] = useState(0) //タグ説明の文字数カウント
      const [isTagEditSuccess, setIsTagEditSuccess] = useState(false) //タグ編集処理成功の有無
      const [isTagDeleteSuccess, setIsTagDeleteSuccess] = useState(false) //タグ削除処理成功の有無
      const [isTagFolderDeleteSuccess, setIsTagFolderDeleteSuccess] = useState(false) //タグフォルダ削除処理成功の有無
      const [isTagCreateSuccess, setIsTagCreateSuccess] = useState(false) //タグフォルダ削除処理成功の有無
      const [isSearching, setIsSearching] = useState(false)


      const resetTagModal = () =>{
            resetState()
            setSendingTagData([])
            setTagLength(0)
            setDescriptionLength(0)
      }



      const [selectedFolderName, setSelectedFolderName] = useState(false)
      const [originalTags, setOriginalTags] = useState([])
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
            colorOptions, tagFolder, setTagFolder, sendingTagData, setSendingTagData,tags, setTags,selectedTagId, setSelectedTagId, deleteTag, setDeleteTag,
            tagLength, setTagLength, descriptionLength, setDescriptionLength, isTagEditSuccess, setIsTagEditSuccess,isTagDeleteSuccess, setIsTagDeleteSuccess,
            isTagFolderDeleteSuccess, setIsTagFolderDeleteSuccess, selectedFolderName,setSelectedFolderName,totalTagsCount, setTotalTagsCount,
            originalTags, setOriginalTags, resetTagModal, isTagCreateSuccess, setIsTagCreateSuccess,
            isSearching, setIsSearching
      }

      return (
            <TagCommonContext.Provider value={value}>
                  {children}
            </TagCommonContext.Provider>
      )
}