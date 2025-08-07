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
      const [inflowActionsData, setInflowActionsData] = useState({})
      const [activeTab, setActiveTab] = useState("actions")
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

      
            const [inflowActions, setInflowActions] = useState([
            { 
                  id: 1, 
                  actionName: 'Instagram広告キャンペーン', 
                  actionCode: 'IG_CAMP_2024_01',
                  tags: [1, 2], 
                  addedCount: 234,
                  createdDate: '2024年1月15日',
                  status: 'active',
                  recentUsers: [
                        { name: '田中太郎', addedAt: '2024-01-20 14:30' },
                        { name: '山田花子', addedAt: '2024-01-20 12:15' },
                        { name: '佐藤次郎', addedAt: '2024-01-19 18:45' }
                  ]
            },
            { 
                  id: 2, 
                  actionName: 'Google検索対策', 
                  actionCode: 'GOOGLE_SEO_2024',
                  tags: [3], 
                  addedCount: 567,
                  createdDate: '2024年1月15日',
                  status: 'active',
                  recentUsers: [
                        { name: '鈴木美咲', addedAt: '2024-01-20 16:20' },
                        { name: '高橋健一', addedAt: '2024-01-20 11:30' }
                  ]
            },
            { 
                  id: 3, 
                  actionName: 'メルマガ特別企画', 
                  actionCode: 'clientId_SPECIAL_JAN',
                  tags: [4], 
                  addedCount: 89,
                  createdDate: '2024年1月15日',
                  status: 'paused',
                  recentUsers: [
                        { name: '伊藤優子', addedAt: '2024-01-19 20:10' },
                        { name: '加藤大輔', addedAt: '2024-01-19 15:22' },
                        { name: '小林麻衣', addedAt: '2024-01-19 09:15' }
                  ]
            },
            { 
                  id: 4, 
                  actionName: '友達紹介キャンペーン', 
                  actionCode: 'FRIEND_REF_2024',
                  tags: [5], 
                  addedCount: 156,
                  createdDate: '2024年1月15日',
                  status: 'active',
                  recentUsers: [
                        { name: '渡辺慎也', addedAt: '2024-01-20 13:45' }
                  ]
            },
            { 
                  id: 5, 
                  actionName: 'Twitter投稿企画', 
                  actionCode: 'TWITTER_POST_JAN',
                  tags: [1], 
                  addedCount: 78,
                  createdDate: '2024年1月15日',
                  status: 'completed',
                  recentUsers: [
                        { name: '中村真理', addedAt: '2024-01-20 10:30' },
                        { name: '木村拓也', addedAt: '2024-01-19 22:18' }
                  ]
            },
                  
            // 既存の5件（省略）
            // ↓ ここから新規追加分 ↓
            { 
                  id: 6, 
                  actionName: 'LINEスタンプキャンペーン', 
                  actionCode: 'LINE_STAMP_2024',
                  tags: [2, 5], 
                  addedCount: 302,
                  createdDate: '2024年1月16日',
                  status: 'active',
                  recentUsers: [
                        { name: '西村陽子', addedAt: '2024-01-21 10:00' },
                        { name: '岡田翔太', addedAt: '2024-01-20 17:45' }
                  ]
            },
            { 
                  id: 7, 
                  actionName: 'YouTube紹介動画', 
                  actionCode: 'YOUTUBE_PR_2024',
                  tags: [3, 4], 
                  addedCount: 421,
                  createdDate: '2024年1月17日',
                  status: 'active',
                  recentUsers: [
                        { name: '井上真央', addedAt: '2024-01-20 21:10' },
                        { name: '松本潤', addedAt: '2024-01-20 19:30' }
                  ]
            },
            { 
                  id: 8, 
                  actionName: 'TikTokチャレンジ', 
                  actionCode: 'TIKTOK_CHALLENGE_24',
                  tags: [1, 3], 
                  addedCount: 198,
                  createdDate: '2024年1月18日',
                  status: 'paused',
                  recentUsers: [
                        { name: '三浦大地', addedAt: '2024-01-19 16:10' },
                        { name: '川口春奈', addedAt: '2024-01-19 14:00' }
                  ]
            },
            { 
                  id: 9, 
                  actionName: 'LINE友達限定クーポン', 
                  actionCode: 'LINE_COUPON_2024',
                  tags: [2], 
                  addedCount: 342,
                  createdDate: '2024年1月18日',
                  status: 'active',
                  recentUsers: [
                        { name: '大野智', addedAt: '2024-01-20 15:00' },
                        { name: '櫻井翔', addedAt: '2024-01-20 12:20' }
                  ]
            },
            { 
                  id: 10, 
                  actionName: 'キャンペーンアンケート', 
                  actionCode: 'SURVEY_CAMP_2024',
                  tags: [4, 5], 
                  addedCount: 122,
                  createdDate: '2024年1月19日',
                  status: 'completed',
                  recentUsers: [
                        { name: '二宮和也', addedAt: '2024-01-19 18:00' },
                        { name: '相葉雅紀', addedAt: '2024-01-19 16:40' }
                  ]
            },
      ])

   

      const value = {
            inflowActionsData,
            setInflowActionsData,
            activeTab,
            setActiveTab,
            tags,
            inflowActions
      }

      return (
            <InflowActionContext.Provider value={value}>
                  {children}
            </InflowActionContext.Provider>
      )
}