import { useEffect, useState } from "react";
import { useNavigate, Link } from 'react-router-dom';
import {useAuth} from "../hooks/useAuth";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const {login, isAuthenticated} = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // connecter l'user
            await login(email, password);

            // si connection reussi, rediriger vers tableau de bord
            navigate('/dashboard', {replace: true});
        } catch (error) {
            setError(error.message || "Erreur lors de la connexion Login.jsx");
        }
    };

    useEffect(() =>{
        if(isAuthenticated){
            navigate('/dashboard', {replace: true});
        }
    }, [isAuthenticated]);

    return (
        <div className="container-lg min-h-screen bg-white flex items-center justify-center px-4">
            <div className="max-w-md bg-green-100 rounded-2xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-center mb-8">Connexion</h2>

                {error && <div className="error-message">{error}</div>}

                <form action="" onSubmit={handleLogin} className="space-y-6">
                    <input
                        type="email"
                        placeholder="Ex.: name@domain.com"
                        value={email}
                        className="form-input w-full"
                        onChange={(e) => setEmail(e.target.value)}
                        required />
                    <input
                        type="password"
                        placeholder="Mot de passe"
                        value={password}
                        className="form-input w-full"
                        onChange={(e) => setPassword(e.target.value)}
                        required />

                    <button type="submit" className="btn btn-green w-full">
                        Se Connecter
                    </button>
                </form>
            </div>
        </div>
    )

};