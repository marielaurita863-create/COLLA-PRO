import { createContext, useState } from 'react';
import authService from '../services/authService';



// 1. creation du context
export const AuthContext = createContext();

//2. creation du provider (Fournisseur de l'etat)
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(authService.getCurrentUser());
    const [loading, setLoading] = useState(false); // Etat de chargement

    // fonction pour gerer l'inscription
    const register = async (name, email, password) => {
        setLoading(true);
        try {
            const data = await authService.register(name, email, password);
            setUser(data.user);
            setLoading(false);

            return data.user;
        } catch (error) {
            setLoading(false);
            throw error;
        }

    };

    const login = async (email, password) => {
        setLoading(true);
        try {
            const data = await authService.login(email, password);
            setUser(data.user);
            setLoading(false);

            return data.user;
        }catch (error) {
            setLoading(false);
            throw error;
        }
    }

    const logout = () => {
        authService.logout();
        setUser(null);
    }

    const isAuthorized = (requiredRole) => {
        if(!user) {
            return false;
        }

        if(!requiredRole) {
            return true;
        }
        return user.role === requiredRole;
    }

    // L'objet qui sera partagé par le contexte
    const contextValue = {
        user,
        loading,
        register,
        login,
        logout,
        isAuthorized,
        isAuthenticated: !!user,
    };

    return (
        //Le provider fournit la valeur du contexte a tous les composants enfants
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};
