import './styles.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Inbox from './pages/Inbox'
import InstanceDetail from './pages/InstanceDetail'
import NewInstance from './pages/NewInstance'
import Delegations from './pages/Delegations'


<Route path="/instances/new" element={<NewInstance />} />

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Inbox />} />
        
        <Route path="/instances/:id" element={<InstanceDetail />} />
        <Route path="/delegations" element={<Delegations />} />
      </Routes>
    </BrowserRouter>
  )
}