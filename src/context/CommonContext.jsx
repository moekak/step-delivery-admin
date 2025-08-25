import { createContext, useContext, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

export const CommonContext = createContext()

export const useCommonContext = () =>{
      const context = useContext(CommonContext);
      if (context === undefined) {
            throw new Error('CommonContext must be used within an UserProvider');
      }
      return context;
}

export const CommonProvider =({children}) =>{

      const [errors, setErrors] = useState([]) // 処理失敗時のエラー
      const [isFetchError, setIsFetchError] = useState(false)
      const [successMessage, setSuccessMessage] = useState("") //処理成功の成功メッセージ
      const [openModal, setOpenModal] = useState(false) // モーダルの表示非表示切り替え
      const [modalMenu, setModalMenu] = useState("") //モーダルのメニュー
      const [shouldShowModal, setShouldShowModal] = useState(false) //処理成功時にモーダルを表示すべきか消すべきか
      const [openMenu, setOpenMenu] = useState(false)
      const [menuId, setMenuId] = useState("")
      const [openMenuId, setOpenMenuId] = useState("")
      const navigate = useNavigate()
      const [searchParams] = useSearchParams();
      const token = searchParams.get('token');
      const [account, setAccount] = useState(null)

      // 処理失敗時の処理
      const errorProcess = (error) =>{
            const newErrors = [] 
            const errorMessages= error["response"]["data"]["error"]["details"]

            if(errorMessages.length === 0 && error["response"]["data"]["error"]["message"] !== ""){
                  newErrors.push(error["response"]["data"]["error"]["message"])
            }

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
      
      // 認証失敗時にログイン画面に飛ばす
      const directToLogin = (error, id) =>{
            const errorCode = error.response.data.error.code
            if(errorCode === "UNAUTHENTICATED") navigate(`/login/${id}`)  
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
            setIsFetchError,
            directToLogin,
            openMenu,
            setOpenMenu,
            menuId,
            setMenuId,
            openMenuId,
            setOpenMenuId,
            token,
            account,
            setAccount

      }
      
            return (
                  <CommonContext.Provider value={value}>
                        {children}
                  </CommonContext.Provider>
            )
}