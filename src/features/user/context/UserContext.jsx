import { createContext, useContext, useState } from "react";
import { useCommonContext } from "../../../context/CommonContext";
import { useParams } from "react-router-dom";

export const UserContext = createContext()

export const useUserContext = () =>{
      const context = useContext(UserContext);
      if (context === undefined) {
            throw new Error('UserContext must be used within an UserProvider');
      }
      return context;
}

export const UserProvider =({children}) =>{
      const id = useParams()
      const [users, setUsers] = useState([])
      const [originalUsers, setOriginalUsers] = useState([])
      const [selectedUser, setSelectedUser] = useState(null)
      const [openMenu, setOpenMenu] = useState(false)
      const [action, setAction] = useState("")
      const [menuId, setMenuId] = useState("")
      const [prefix, setPrefix] = useState({account_id: id})
      const [isNewPrefix, setIsNewPrefix] = useState(true)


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
            setOriginalUsers, originalUsers,
            prefix, setPrefix,
            isNewPrefix,
            setIsNewPrefix
      }
      
            return (
                  <UserContext.Provider value={value}>
                        {children}
                  </UserContext.Provider>
            )
}