import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './features/dashboard/components/Dashboard'
import Tag from './features/tag/components/Tag'
import { InflowActionProvider } from './features/inflow/context/InflowActionContext'
import Inflow from './features/inflow/components/Inflow'


function App() {
      const [count, setCount] = useState(0)

      return (
            <InflowActionProvider>
                  <Routes>
                        <Route path="/dashboard" element={<Dashboard/>}/>
                        <Route path="/tag" element={<Tag/>}/>
                        <Route path="/inflow" element={<Inflow/>}/>  
                  </Routes>
            </InflowActionProvider>

      )
}

export default App
