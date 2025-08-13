import { useEffect, useState } from "react"
import { Navigate, useParams, useSearchParams} from "react-router-dom"
import { checkAuth } from "../../services/AuthService"
import PageLoading from "../ui/PageLoading"

const PrivateRoute = ({children,  redirectTo = "/login"}) =>{
      const [isAuthenticated, setIsAutenticated] = useState(null)
      const { id } = useParams();
      const [searchParams] = useSearchParams();
      const token = searchParams.get('token');
      useEffect(()=>{
            checkAuth(token).then(user => setIsAutenticated(!!user))
      }, [])

      if (isAuthenticated === null) {
            return <PageLoading/> // ローディング表示など
      }

      if (!isAuthenticated) {
            const dynamicRedirect = redirectTo.replace(":id", id);
            return <Navigate to={dynamicRedirect} />;
      }

      return children;

}
export default PrivateRoute