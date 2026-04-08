import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Home() {
    const { isAuthenticated } = useAuth()

    return (
        <div className="min-h-screen bg-green-50 flex flex-col justify-center items-center p-4">
            <div className="max-w-4xl w-full text-center">
                <header className="mb-10">
                    <h1 className="text-5xl font-heading font-extrabold mb-6 text-dark-500">
                        Bienvenue sur CollabPro<br />
                        <span className="text-green-500">G</span>.
                        <span className="text-yellow-500">L</span>.
                        <span className="text-green-500">C</span>.
                        SARL
                    </h1>
                    <h3 className="text-2xl text-dark-700 font-extrabold">
                        <span className="text-green-500">Gestion</span>-
                        <span className="text-yellow-500">Liaison</span>-
                        <span className="text-green-500">Collaboration</span>
                        </h3>
                    <p className="text-lg text-dark-500">
                        la solution à la vie quotidienne des employés </p>
                </header>

                <main className="mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {/* caracteristique 1 */}
                    <div className="p-6 bg-green-100 shadow-lg rounded-lg border-t-4 border-green-500 
                    transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
                            <h3 className="text-xl font-semibold text-dark-300 uppercase mb-2">Gestion des Membres</h3>
                            <p className="text-dark-500">
                                Creez des projets, assignez des responsabilites et gerez
                                les membres d'equipes efficacement.
                            </p>
                        </div>
                    {/* caracteristique 2 */}
                        <div className="p-6 bg-yellow-100 shadow-lg rounded-lg border-t-4 border-yellow-500
                        transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
                            <h3 className="text-xl font-semibold text-dark-300 uppercase mb-2">Suivi des Taches</h3>
                            <p className="text-dark-500">
                                Organisez les taches par status (to-do , En cours, Fait, Terminer) par priorité.
                            </p>
                        </div>
                        {/*caracteristique 3 */}
                        <div className="p-6 bg-green-100 shadow-lg rounded-lg border-t-4 border-green-500
                        transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
                            <h3 className="text-xl font-semibold text-dark-300 uppercase mb-2">Collaboration securisée</h3>
                            <p className="text-dark-500">
                            Seuls les membres autorisés peuvent acceder et modifier des données du projet.
                            </p>
                        </div>
                    </div>
                </main>

                {/* call to action section*/}
                <footer className="mt-10">
                    {isAuthenticated ? (
                        <Link 
                        to="/dashboard"
                        className="inline-block btn btn-green rounded-full"
                        >
                            acceder au tableau de bord
                        </Link>
                    ): (
                        <div className="space-x-4">
                            <Link 
                        to="/login"
                        className="inline-block btn btn-green rounded-full"
                        >
                            Se connecter
                            </Link>
                            <Link  
                        to="/register"
                        className="inline-block btn btn-yellow rounded-full"
                        >
                        S'instrire
                
                        </Link>

                        </div>
                    )}

                </footer>
            </div>
        </div>
    )
};