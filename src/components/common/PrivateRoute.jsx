import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"

import { checkAuth } from "../../services/AuthService"
import PageLoading from "../ui/PageLoading"

const PrivateRoute = ({children,  redirectTo = "/login"}) =>{
      const [isAuthenticated, setIsAutenticated] = useState(null)
      useEffect(()=>{
            checkAuth().then(user => setIsAutenticated(!!user))
      }, [])

      if (isAuthenticated === null) {
            return <PageLoading/> // ローディング表示など
      }

      return isAuthenticated ? children : <Navigate to={redirectTo} />
}
export default PrivateRoute