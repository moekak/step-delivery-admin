import { useEffect, useState } from "react"
import { Navigate, useParams, useSearchParams} from "react-router-dom"
import { checkAuth } from "../../services/AuthService"
import PageLoading from "../ui/PageLoading"
import { useCommonContext } from "../../context/CommonContext"

const PrivateRoute = ({children, redirectTo = "/login"}) => {
      const [isAuthenticated, setIsAuthenticated] = useState(null)
      const { setAccount } = useCommonContext();
      const { id } = useParams();
      const [searchParams] = useSearchParams();
      const token = searchParams.get('token');
      
      useEffect(() => {
            checkAuth(token, id)
            .then((user) => {
                  setIsAuthenticated(!!user)
                  console.log("認証結果:", user);
                  
                  // userが存在し、かつuser.accountが存在する場合のみsetAccount
                  if (user && user.account) {
                        setAccount(user.account);
                  }
            })
            .catch((error) => {
                  console.error('認証エラー:', error);
                  setIsAuthenticated(false);
                  setAccount(null); // エラー時はアカウントをクリア
            });
      }, [token, id, setAccount]); // 依存配列を追加

      if (isAuthenticated === null) {
            return <PageLoading/> // ローディング表示
      }

      if (!isAuthenticated) {
            const dynamicRedirect = redirectTo.replace(":id", id);
            return <Navigate to={dynamicRedirect} />;
      }

      return children;
}

export default PrivateRoute