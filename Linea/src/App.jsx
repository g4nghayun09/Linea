import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './login.jsx'
import Signup from './signup.jsx'
import Settlement from './settlemen.jsx'
import Adjustment from './adjustment'
import Main_page from './main_page.jsx';
import Friends from './friends.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/main" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/settlement" element={<Settlement />} />
                <Route path="/adjustment" element={<Adjustment />} />
                <Route path="/main" element={<Main_page/>} />
                <Route path="/friends" element={<Friends />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
