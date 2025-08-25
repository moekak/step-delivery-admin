import { createContext, useContext, useState } from "react";
import { useParams } from "react-router-dom";


export const InflowActionContext = createContext()

export const useInflowActionContext = () =>{
      const context = useContext(InflowActionContext);
      if (context === undefined) {
            throw new Error('InflowActionContext must be used within an InflowActionProvider');
      }
      return context;
}

export const InflowActionProvider = ({children})=>{
      const [selectedFolder, setSelectedFolder] = useState("")
      const [inflowActionsData, setInflowActionsData] = useState({})
      const [originalInflowActionsData, setOriginalInflowActionsData] = useState({})
      const [inflowActionDetail, setInflowActionDetail] = useState({})
      const [selectedInflowAction, setSelectedInflowAction] = useState()
      const [activeTab, setActiveTab] = useState("actions")
      const [isInflowActionDeleteSuccess, setIsInflowActionDeleteSuccess] = useState(false)
      const [isInflowActionFolderDeleteSuccess, setIsInflowActionFolderDeleteSuccess] = useState(false)
      const [isInflowActionEditSuccess, setIsInflowActionEditSuccess] = useState(false)
            const [tags, setTags] = useState([
            { id: 1, name: 'SNS流入', color: '#059669', count: 45, createdAt: '2024-01-15', description: 'SNSからの流入' },
            { id: 2, name: '広告流入', color: '#dc2626', count: 78, createdAt: '2024-01-10', description: 'Web広告からの流入' },
            { id: 3, name: '検索流入', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '検索エンジンからの流入' },
            { id: 4, name: 'メール流入', color: '#2563eb', count: 34, createdAt: '2024-01-05', description: 'メールマガジンからの流入' },
            { id: 5, name: '友達紹介', color: '#7c3aed', count: 56, createdAt: '2024-01-03', description: '友達紹介による流入' },
            // 追加のサンプルタグ（100個以上を想定）
            { id: 6, name: '新規顧客', color: '#059669', count: 234, createdAt: '2024-01-15', description: '初めて購入したお客様' },
            { id: 7, name: 'VIP会員', color: '#dc2626', count: 56, createdAt: '2024-01-10', description: '年間10万円以上購入' },
            { id: 8, name: '休眠顧客', color: '#6b7280', count: 123, createdAt: '2024-01-08', description: '3ヶ月以上購入なし' },
            { id: 9, name: 'アクティブユーザー', color: '#2563eb', count: 456, createdAt: '2024-01-05', description: '週1回以上アクセス' },
            { id: 10, name: 'キャンペーン参加者', color: '#7c3aed', count: 89, createdAt: '2024-01-03', description: '最新キャンペーンに参加' },
            { id: 11, name: '20代ユーザー', color: '#ea580c', count: 167, createdAt: '2024-01-12', description: '20歳から29歳のユーザー' },
            { id: 12, name: '30代ユーザー', color: '#ea580c', count: 203, createdAt: '2024-01-12', description: '30歳から39歳のユーザー' },
            { id: 13, name: '40代ユーザー', color: '#ea580c', count: 145, createdAt: '2024-01-12', description: '40歳から49歳のユーザー' },
            { id: 14, name: '関東エリア', color: '#059669', count: 334, createdAt: '2024-01-11', description: '関東地方在住のユーザー' },
            { id: 15, name: '関西エリア', color: '#059669', count: 267, createdAt: '2024-01-11', description: '関西地方在住のユーザー' },
            { id: 16, name: 'モバイルユーザー', color: '#2563eb', count: 567, createdAt: '2024-01-09', description: 'スマートフォンからのアクセス' },
            { id: 17, name: 'PCユーザー', color: '#2563eb', count: 234, createdAt: '2024-01-09', description: 'パソコンからのアクセス' },
            { id: 18, name: 'リピーター', color: '#7c3aed', count: 345, createdAt: '2024-01-07', description: '複数回購入経験あり' },
            { id: 19, name: '高額購入者', color: '#dc2626', count: 78, createdAt: '2024-01-06', description: '1回の購入額が高いユーザー' },
            { id: 20, name: 'セール利用者', color: '#ea580c', count: 456, createdAt: '2024-01-04', description: 'セール期間中に購入' }
      ])



      const value = {
            inflowActionsData,
            setInflowActionsData,
            activeTab,
            setActiveTab,
            tags,
            setInflowActionDetail,
            inflowActionDetail,
            selectedInflowAction,
            setSelectedInflowAction,
            originalInflowActionsData,
            setOriginalInflowActionsData,
            isInflowActionDeleteSuccess,
            setIsInflowActionDeleteSuccess,
            selectedFolder,
            setSelectedFolder,
            isInflowActionFolderDeleteSuccess,
            setIsInflowActionFolderDeleteSuccess,
            isInflowActionEditSuccess,
            setIsInflowActionEditSuccess
      }

      return (
            <InflowActionContext.Provider value={value}>
                  {children}
            </InflowActionContext.Provider>
      )
}