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
      const [originalUsers, setOriginalUsers] = useState([])
      const [selectedUser, setSelectedUser] = useState(null)
      const [openMenu, setOpenMenu] = useState(false)
      const [action, setAction] = useState("")
      const [menuId, setMenuId] = useState("")
      const [isSuccess, setIsSuccess] = useState(false) //処理成功かどうか
      const [successMessage, setSuccessMessage] = useState("") //処理成功時のメッセージ格納


      const value = {
            users,
            setUsers, 
            selectedUser, 
            setSelectedUser, 
            openMenu,
            setOpenMenu,
            action,
            setAction,
            menuId,
            setMenuId,
            isSuccess, 
            setIsSuccess,
            successMessage,
            setSuccessMessage,
            setOriginalUsers, originalUsers
      }
      
            return (
                  <UserContext.Provider value={value}>
                        {children}
                  </UserContext.Provider>
            )
}