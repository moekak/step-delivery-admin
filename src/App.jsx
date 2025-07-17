import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './features/dashboard/components/Dashboard'
import Tag from './features/tag/components/Tag'
import { InflowActionProvider } from './features/inflow/context/InflowActionContext'
import Inflow from './features/inflow/components/Inflow'
import UserManagement from './features/user/components/UserManagement'
import { UserProvider } from './features/user/context/UserContext'
import { TagCreateProvider } from './features/tag/context/TagCreateContext'
import StepDeliveryManagement from './features/stepMessage/StepDeliveryManagement'
import CreateScenario from './features/stepMessage/CreateScenario'
import EditScenario from './features/stepMessage/EditScenario'
import Login from './features/auth/components/Login'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import StepDeliveryDetail from './features/stepMessage/StepDeliveryDetail'
import PrivateRoute from './components/common/PrivateRoute'

const queryClient = new QueryClient();

function App() {

      return (
            <QueryClientProvider client={queryClient}>
                  <InflowActionProvider>
                  <UserProvider>
                  <TagCreateProvider>
                        <Routes>
                              <Route path="/login" element={<Login/>}/>
                              <Route path="/" element={<Dashboard/>}/>
                              <Route path="/tag" 
                              element={
                                          <PrivateRoute redirectTo="/login">
                                                <Tag />
                                          </PrivateRoute>
                                    }
                              />
                              <Route path="/inflow" element={<Inflow/>}/>  
                              <Route path="/user" element={<UserManagement/>}/>  
                              <Route path="/stepMessage" element={<StepDeliveryManagement/>}/>  
                              <Route path="/create/stepMessage" element={<CreateScenario/>}/>  
                              <Route path="/edit/stepMessage" element={<EditScenario/>}/>  
                              <Route path="/show/stepMessage" element={<StepDeliveryDetail/>}/>  
                        </Routes>  
                  </TagCreateProvider>
                  </UserProvider>
                  </InflowActionProvider>

            </QueryClientProvider>

      )
}

export default App
