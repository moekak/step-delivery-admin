import { createContext, useContext, useState } from "react";

export const TagEditContext = createContext()

export const useTagEditContext = ()=>{
      const context = useContext(TagEditContext);
      if (context === undefined) {
            throw new Error('TagEditContext must be used within an TagEditProvider');
      }
      return context;
}

export const TagEditProvider = ({children}) =>{
      const [selectedTagId, setselectedTagId] = useState("")
      const [showTagEditModal, setShowTagEditModal] = useState(false)
      const value = {
            selectedTagId,
            setselectedTagId,
            showTagEditModal,
            setShowTagEditModal
      }

      return (
            <TagEditContext.Provider value={value}>
                  {children}
            </TagEditContext.Provider>
      )
}