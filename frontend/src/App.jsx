import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from "../pages/Register.jsx";
import Login from "../pages/Login.jsx";
import Home from '../pages/Home.jsx';
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoutes.jsx"
import ProjetDetails from '../pages/ProjetDetails.jsx';


function App() {
    return (
        // BrowserRouter permet d'utiliser l'API 'historique' du navigateur pour le routage
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login/>} />
                <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard/>}  />} />
                <Route path="/projets/:projetId" element={<ProtectedRoute element={<ProjetDetails />} />} />
            </Routes>
        </BrowserRouter>
    );
}
export default App;
