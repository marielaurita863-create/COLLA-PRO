import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "../pages/Register.jsx";
import Login from "../pages/Login.jsx";
import Dashboard from "../pages/Dashboard";

function App() {
    return (
        // BrowserRouter permet d'utiliser l'API 'historique' du navigateur pour le routage
        <BrowserRouter>
            {/*route definit l'ensemble des chemins possibles*/}
            <Routes>
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login/>} />
                <Route path="/dashboard" element={<Dashboard/>} />
            </Routes>
        </BrowserRouter>
    );
}
export default App;
