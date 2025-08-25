import { createContext, useContext, useState } from "react";

export const AccountContext = createContext()

export const useAccountContext = () =>{
      const context = useContext(AccountContext);
      if (context === undefined) {
            throw new Error('UserContext must be used within an UserProvider');
      }
      return context;
}

export const AccountProvider =({children}) =>{
      const [isNewPrefix, setIsNewPrefix] = useState(true)
      const [isNewLiff, setIsNewLiff] = useState(true)
      const [prefix, setPrefix] = useState({})
      const [liff, setLiff] = useState({})


      const value = {
            prefix,
            setPrefix,
            isNewPrefix,
            setIsNewPrefix,
            liff,
            setLiff,
            isNewLiff,
            setIsNewLiff
      }
      
            return (
                  <AccountContext.Provider value={value}>
                        {children}
                  </AccountContext.Provider>
            )
}