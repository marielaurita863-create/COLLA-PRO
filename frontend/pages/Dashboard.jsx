import React, {useEffect, useState} from "react";
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from "react-router-dom";
import projetService from "../services/projetService";
import ProjetForm from "../components/ProjetForm";

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [projets, setProjets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    }
    const fetchProjets = async () => {
        try {
            const data = await projetService.getProjets();

            setProjets(data);
            setMessage(null);
        }catch(error){
            setMessage(error.message);
            // en cas de token invalide on deconnecte l'utilisateur
            if(error.message.includes("Acces non autorise")) {
                handleLogout();
            }
        }finally {
            setLoading(false);
        }
    }

        useEffect(()=> {
            fetchProjets();
        }, []);

        const handleProjetCreated = (newProjet)=> {
            setProjets([newProjet, ...projets])
        };

        if(loading) {
            return <div className="p-8">Chargement du tableau de bord...</div>
        }

    return (
        <div className="p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Bienvenue, {user ? user.name : "Utilisateur"}!</h1>
                <button onClick={handleLogout} className="btn bg-red-600 px-5 text-white rounded-full
                hover:bg-red-400">Deconnexion</button>
            </header>

            

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                <ProjetForm onProjetCreated={handleProjetCreated}/>
                </div>

                <div className="md:col-span-2">
                    <h2 className="text-2xl font-semibold mb-4">Vos projets</h2>
                    {message && <p className="Error-message">{message} </p>}

                    {projets.length == 0 && !loading && !message? (
                        <p className="text-gray-500">Aucun projet trouvé. Creez en un pour commencer.</p>
                    ): (
                        <div> 
                            {projets.map((projet) => (
                                <div className="card hover:bg-green-100 transition duration-300" key={projet._id}>
                                    <Link to={`/projets/${projet._id}`}  key={projet._id}>
                                    <h3 className="text-gray-600 text-sm ">{projet.title}</h3>
                                    <p>{projet.description}</p>
                                    <p className="card-muted">Crée le : {new Date(projet.createdAt).toLocaleDateString()} Par {projet.owner.name}
                                        | Nombre de participant(s): {" "} {projet.members.length}</p>
                                        </Link>

                                </div>
                            ))}
                        
                        </div>
                    )

                    }
                </div>
            </div>
        </div>
    )
};

export default Dashboard;