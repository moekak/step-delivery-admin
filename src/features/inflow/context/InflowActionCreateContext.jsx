import { createContext, useContext } from "react";

export const InflowActionCreateContext = createContext()

export const useInflowActionContext = ()=>{
      const context = useContext(InflowActionCreateContext);
      if (context === undefined) {
            throw new Error('InflowActionCreateContext must be used within an InflowActionCreateProvider');
      }
      return context;
}

export const InflowActionCreateProvider = ({children}) =>{
      const [actionData, setActionData] = useState({
            name: "",
            liffId: "",
            tag: [],
            adcode : "",
            status: "",
            folder
      })
}