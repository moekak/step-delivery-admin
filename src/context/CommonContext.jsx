import { createContext, useContext, useState } from "react";

export const CommonContext = createContext()

export const useCommonContext = () =>{
      const context = useContext(CommonContext);
      if (context === undefined) {
            throw new Error('CommonContext must be used within an UserProvider');
      }
      return context;
}

export const CommonProvider =({children}) =>{

      const [errors, setErrors] = useState() // 処理失敗時のエラー
      const [isFetchError, setIsFetchError] = useState(false)
      const [successMessage, setSuccessMessage] = useState("") //処理成功の成功メッセージ
      const [openModal, setOpenModal] = useState(false) // モーダルの表示非表示切り替え
      const [modalMenu, setModalMenu] = useState("") //モーダルのメニュー
      const [shouldShowModal, setShouldShowModal] = useState(false) //処理成功時にモーダルを表示すべきか消すべきか


      // 処理失敗時の処理
      const errorProcess = (error) =>{
            console.log(error);
            
            const newErrors = [] 
            const errorMessages= error["response"]["data"]["error"]["details"]

            for(const errorMessage in errorMessages){
                  newErrors.push(errorMessages[errorMessage][0])
            }
            setErrors(newErrors)
      }


      // 処理作成時の共通処理
      const resetState = (showModal = false) =>{
            if(!showModal){
                  setModalMenu(false)  
                  setModalMenu("")
            } 
            setErrors([])
            setSuccessMessage("")
      }
      

      const value = {
            errors,
            setErrors,
            successMessage,
            setSuccessMessage,
            openModal,
            setOpenModal,
            modalMenu,
            setModalMenu,
            shouldShowModal,
            setShouldShowModal,
            resetState,
            errorProcess,
            isFetchError,
            setIsFetchError
      }
      
            return (
                  <CommonContext.Provider value={value}>
                        {children}
                  </CommonContext.Provider>
            )
}