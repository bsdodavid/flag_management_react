import './App.css';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/auth/login';
import SignUp from './pages/auth/signup';

function App() {
  return (
    <>
      {/* routes */}
      <div style={{padding:'10px'}}>
          <Routes>
            <Route path='/' element={<Login/>}/>
            <Route path="/sign-up" element={<SignUp/>}/>
          </Routes>
      </div>
      

    </>
  )
}

export default App
