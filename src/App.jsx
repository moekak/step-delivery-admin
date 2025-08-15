
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './features/dashboard/components/Dashboard'
import Tag from './features/tag/components/Tag'
import { InflowActionProvider } from './features/inflow/context/InflowActionContext'
import Inflow from './features/inflow/components/Inflow'
import UserManagement from './features/user/components/UserManagement'
import { UserProvider } from './features/user/context/UserContext'
import StepDeliveryManagement from './features/stepMessage/StepDeliveryManagement'
import CreateScenario from './features/stepMessage/CreateScenario'
import EditScenario from './features/stepMessage/EditScenario'
import Login from './features/auth/components/Login'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import StepDeliveryDetail from './features/stepMessage/StepDeliveryDetail'
import PrivateRoute from './components/common/PrivateRoute'
import { TagCommonProvider } from './features/tag/context/TagCommonContext'
import { UserSearchProvider } from './features/user/context/UserSearchContext'
import { CommonProvider } from './context/CommonContext'
import NotFound from './components/ui/NotFound'
import NotFoundPage from './components/ui/NotFound'
import { InflowActionCreateProvider } from './features/inflow/context/InflowActionCreateContext'
import Account from './features/account/components/Account'
import { AccountProvider } from './features/account/context/useAccount'
import { InflowActionSearchProvider } from './features/inflow/context/InflowActionSearchContext'


const queryClient = new QueryClient();


function App() {

      return (
            <QueryClientProvider client={queryClient}>
                  <CommonProvider>
                  <UserProvider>
                  <TagCommonProvider>
                  <UserSearchProvider>
                  <InflowActionCreateProvider>
                  <InflowActionProvider>
                  <AccountProvider>
                  <InflowActionSearchProvider>
                                                <Routes>
                              <Route path="/login/:id" element={<Login/>}/>
                              {/* <Route path="/:id" element={<Dashboard/>}/> */}
                              <Route path="/tag/:id" 
                                    element={
                                                <PrivateRoute redirectTo="/login/:id">
                                                      <Tag />
                                                </PrivateRoute>
                                          }
                              />
                              <Route path="/user/:id" 
                                    element={
                                                <PrivateRoute redirectTo="/login/:id">
                                                      <UserManagement />
                                                </PrivateRoute>
                                          }
                              />
                              <Route path="/inflow/:id" 
                                    element={
                                                <PrivateRoute redirectTo="/login/:id">
                                                      <Inflow />
                                                </PrivateRoute>
                                          }
                              />
                              <Route path="/account/:id" 
                                    element={
                                                <PrivateRoute redirectTo="/login/:id">
                                                      <Account />
                                                </PrivateRoute>
                                          }
                              />
                              {/* <Route path="/user/:id" element={<UserManagement/>}/>   */}
                              {/* <Route path="/stepMessag/:id" element={<StepDeliveryManagement/>}/>  
                              <Route path="/create/stepMessage/:id" element={<CreateScenario/>}/>  
                              <Route path="/edit/stepMessage/:id" element={<EditScenario/>}/>   */}
                              <Route path="/show/stepMessage/:id" element={<StepDeliveryDetail/>}/>  
                               {/* 404 ページを追加 */}
                              <Route path="*" element={<NotFoundPage />} />
                        </Routes> 
                  </InflowActionSearchProvider>
                  </AccountProvider>
                  </InflowActionProvider>
                  </InflowActionCreateProvider>
                  </UserSearchProvider> 
                  </TagCommonProvider>
                  </UserProvider>
                  </CommonProvider>
                  
            </QueryClientProvider>

      )
}

export default App
