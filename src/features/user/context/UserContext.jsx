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
      const [users, setUsers] = useState([])
      const [originalUsers, setOriginalUsers] = useState([])
      const [selectedUser, setSelectedUser] = useState(null)
      const [action, setAction] = useState("")
      const [adCodes, setAdcodes] = useState([]);

      const value = {
            users,
            setUsers, 
            selectedUser, 
            setSelectedUser, 
            action,
            setAction,
            setOriginalUsers, originalUsers,
            adCodes,
            setAdcodes
      }
      
            return (
                  <UserContext.Provider value={value}>
                        {children}
                  </UserContext.Provider>
            )
}