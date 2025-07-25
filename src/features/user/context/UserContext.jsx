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

      
      const [users, setUsers] = useState([])
      const [selectedUser, setSelectedUser] = useState(null)




      const [action, setAction] = useState("")
      const [openMenu, setOpenMenu] = useState(false)
      const [menuId, setMenuId] = useState("")
      const [activeTab, setActiveTab] = useState('all')
      const [searchQuery, setSearchQuery] = useState('')
      const [selectedTags, setSelectedTags] = useState([])
      const [sortBy, setSortBy] = useState('lastActive')
      const [showFilters, setShowFilters] = useState(false)


      // const getFilteredUsers = () => {
      //       return users.filter(user => {
      //             const matchesSearch = 
      //                   user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      //                   user.userId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      //                   user.lineId.toLowerCase().includes(searchQuery.toLowerCase())

      //             let matchesTab = true
      //             if (activeTab === 'active') matchesTab = user.status === 'active'
      //             else if (activeTab === 'inactive') matchesTab = user.status === 'inactive'
      //             else if (activeTab === 'blocked') matchesTab = user.status === 'blocked'
      //             else if (activeTab === 'vip') matchesTab = user.tags.includes('VIP')

      //             const matchesTags = selectedTags.length === 0 || 
      //             selectedTags.some(tag => user.tags.includes(tag))

      //             return matchesSearch && matchesTab && matchesTags
      //       })
      // }

      // const filteredUsers = getFilteredUsers()


      const value = {
            action,
            setAction,
            menuId,
            setMenuId,
            openMenu,
            setOpenMenu,
            // filteredUsers,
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