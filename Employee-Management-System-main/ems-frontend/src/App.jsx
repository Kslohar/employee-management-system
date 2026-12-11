import './App.css'
import FooterComponent from './assets/components/FooterComponent'
import HeaderComponent from './assets/components/HeaderComponent'
import ListEmployeeComponents from './assets/components/ListEmployeeComponents'
import EmployeeComponent from './assets/components/EmployeeComponent'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
function App() {
  return (
    <>
    <BrowserRouter>
    <HeaderComponent />

    <Routes>

      <Route path='/' element={<ListEmployeeComponents />} />

      <Route path='/employees' element={<ListEmployeeComponents />} />

      <Route path='/add-employee' element={<EmployeeComponent />} />

      <Route path='/update-employee/:id' element={<EmployeeComponent />} />
      
    </Routes>

      <FooterComponent />
    </BrowserRouter>
    </>
  )
}

export default App