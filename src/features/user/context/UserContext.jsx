import { createContext, useContext, useState } from "react";

export const UserContext = createContext()

export const useUserContext = () =>{
      const context = useContext(UserContext);
      if (context === undefined) {
            throw new Error('UserContext must be used within an UserProvider');
      }
      return context;
}

export const UserProvider =({children}) =>{
      
      const [users, setUsers] = useState([
            { 
                  id: 1, 
                  name: '田中太郎', 
                  userId: 'U0001',
                  lineId: '@tanaka_taro',
                  status: 'active',
                  registeredDate: '2024-01-15 14:30',
                  lastActive: '2024-03-14 10:15',
                  lastMessage: '2024-03-14 09:30',
                  messageCount: 156,
                  tags: ['VIP', '優良顧客', '東京'],
                  stepStatus: { id: 2, name: '商品紹介', step: 3, total: 5 },
                  accessFrequency: 'high',
                  avgResponseTime: '5分',
                  blockStatus: null,
                  purchaseTotal: 125000,
                  notes: 'テキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキストテキスト',
                  devices: ['iOS', 'Web'],
                  score: 85
            },
            { 
                  id: 2, 
                  name: '山田花子', 
                  userId: 'U0002',
                  lineId: '@yamada_h',
                  status: 'active',
                  registeredDate: '2024-01-10 09:45',
                  lastActive: '2024-03-13 18:22',
                  lastMessage: '2024-03-12 15:00',
                  messageCount: 89,
                  tags: ['新規顧客', '女性', '大阪'],
                  stepStatus: { id: 1, name: 'ウェルカム', step: 2, total: 3 },
                  accessFrequency: 'medium',
                  avgResponseTime: '30分',
                  blockStatus: null,
                  purchaseTotal: 15000,
                  notes: '初回購入済み。アフターフォロー中。',
                  devices: ['Android'],
                  score: 65
            },
            { 
                  id: 3, 
                  name: '佐藤次郎', 
                  userId: 'U0003',
                  lineId: '@sato_j',
                  status: 'inactive',
                  registeredDate: '2023-12-05 16:20',
                  lastActive: '2024-01-20 12:00',
                  lastMessage: '2024-01-15 10:30',
                  messageCount: 23,
                  tags: ['休眠顧客'],
                  stepStatus: null,
                  accessFrequency: 'low',
                  avgResponseTime: '3日',
                  blockStatus: null,
                  purchaseTotal: 0,
                  notes: '反応が薄い。再エンゲージメント必要。',
                  devices: ['Web'],
                  score: 25
            },
            { 
                  id: 4, 
                  name: '鈴木美咲', 
                  userId: 'U0004',
                  lineId: '@suzuki_m',
                  status: 'blocked',
                  registeredDate: '2024-02-01 11:15',
                  lastActive: '2024-02-15 09:30',
                  lastMessage: '2024-02-15 09:00',
                  messageCount: 234,
                  tags: ['ブロック済み'],
                  stepStatus: null,
                  accessFrequency: 'none',
                  avgResponseTime: '-',
                  blockStatus: { date: '2024-02-15 10:00', reason: 'ユーザーからブロック' },
                  purchaseTotal: 45000,
                  notes: 'ユーザー側からブロックされた。',
                  devices: ['iOS', 'Android'],
                  score: 0
            },
            { 
                  id: 5, 
                  name: '高橋健一', 
                  userId: 'U0005',
                  lineId: '@takahashi_k',
                  status: 'active',
                  registeredDate: '2023-11-20 13:45',
                  lastActive: '2024-03-14 11:00',
                  lastMessage: '2024-03-14 10:45',
                  messageCount: 512,
                  tags: ['VIP', 'リピーター', '優良顧客', '東京'],
                  stepStatus: { id: 3, name: 'リピーター向け', step: 5, total: 5 },
                  accessFrequency: 'high',
                  avgResponseTime: '即時',
                  blockStatus: null,
                  purchaseTotal: 380000,
                  notes: '最優良顧客。新商品の先行案内対象。',
                  devices: ['iOS', 'Web', 'Android'],
                  score: 95
            }
      ])

      const [action, setAction] = useState("")
      const [openMenu, setOpenMenu] = useState(false)
      const [menuId, setMenuId] = useState("")
      const [activeTab, setActiveTab] = useState('all')
      const [searchQuery, setSearchQuery] = useState('')
      const [selectedTags, setSelectedTags] = useState([])
      const [sortBy, setSortBy] = useState('lastActive')
      const [showFilters, setShowFilters] = useState(false)
      const [selectedUser, setSelectedUser] = useState(null)

      const getFilteredUsers = () => {
            return users.filter(user => {
                  const matchesSearch = 
                        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        user.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        user.lineId.toLowerCase().includes(searchQuery.toLowerCase())

                  let matchesTab = true
                  if (activeTab === 'active') matchesTab = user.status === 'active'
                  else if (activeTab === 'inactive') matchesTab = user.status === 'inactive'
                  else if (activeTab === 'blocked') matchesTab = user.status === 'blocked'
                  else if (activeTab === 'vip') matchesTab = user.tags.includes('VIP')

                  const matchesTags = selectedTags.length === 0 || 
                  selectedTags.some(tag => user.tags.includes(tag))

                  return matchesSearch && matchesTab && matchesTags
            })
      }

      const filteredUsers = getFilteredUsers()


      const value = {
            action,
            setAction,
            menuId,
            setMenuId,
            openMenu,
            setOpenMenu,
            filteredUsers,
            users, 
            setUsers,
            activeTab,
            setActiveTab,
            searchQuery,
            setSearchQuery, 
            selectedTags,
            setSelectedTags,
            sortBy,
            setSortBy,
            showFilters,
            setShowFilters,
            selectedUser, 
            setSelectedUser
      }
      
            return (
                  <UserContext.Provider value={value}>
                        {children}
                  </UserContext.Provider>
            )
}