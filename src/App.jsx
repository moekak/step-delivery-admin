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


function App() {

      return (
            <InflowActionProvider>
            <UserProvider>
            <TagCreateProvider>
                  <Routes>
                        <Route path="/" element={<Dashboard/>}/>
                        <Route path="/tag" element={<Tag/>}/>
                        <Route path="/inflow" element={<Inflow/>}/>  
                        <Route path="/user" element={<UserManagement/>}/>  
                        <Route path="/stepMessage" element={<StepDeliveryManagement/>}/>  
                        <Route path="/create/stepMessage" element={<CreateScenario/>}/>  
                        <Route path="/edit/stepMessage" element={<EditScenario/>}/>  
                  </Routes>  
            </TagCreateProvider>
            </UserProvider>
            </InflowActionProvider>

      )
}

export default App
