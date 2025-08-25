import { createContext, useContext, useState } from "react";
import { useParams } from "react-router-dom";

// Contextの作成
export const InflowActionCreateContext = createContext();

// カスタムフックの作成
export const useInflowActionCreateContext = () => {
      const context = useContext(InflowActionCreateContext);
      if (context === undefined) {
            throw new Error('InflowActionCreateContext must be used within an InflowActionCreateProvider');
      }
      return context;
};

// Providerコンポーネントの作成
export const InflowActionCreateProvider = ({ children }) => {
      const [inflowFolders, setInflowFolders] = useState([]);
      const [inflowActions, setInflowActions] = useState({})

      const value = {
            inflowFolders,
            setInflowFolders,
            inflowActions,
            setInflowActions
      };

  // Providerを使用する際に、正しいコンテキストを使用する
      return (
            <InflowActionCreateContext.Provider value={value}>
                  {children}
            </InflowActionCreateContext.Provider>
      );
};
