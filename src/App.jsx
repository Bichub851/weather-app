
import './App.css'
import Display from './Display'

import { Routes, Route } from 'react-router-dom';
function App() {
  

  return (
    <>
    <Routes>
     
      <Route path="/" element={<Display />} />
    </Routes>
    </>
  )
}

export default App
