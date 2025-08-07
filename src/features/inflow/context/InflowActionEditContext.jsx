import { createContext, useContext, useState } from "react";
import { useParams } from "react-router-dom";

// Contextの作成
export const InflowActionEditContext = createContext();

// カスタムフックの作成
export const useInflowActionEditContext = () => {
      const context = useContext(InflowActionEditContext);
      if (context === undefined) {
            throw new Error('InflowActionEditContext must be used within an InflowActionEditProvider');
      }
      return context;
};

// Providerコンポーネントの作成
export const InflowActionEditProvider = ({ children }) => {
      const [selectedInflowAction, setSelectedInflowAction] = useState()
      

      const value = {
            selectedInflowAction,
            setSelectedInflowAction
      }
      return (
            <InflowActionEditContext.Provider value={value}>
                  {children}
            </InflowActionEditContext.Provider>
      );
};
