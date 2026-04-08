import axios from "axios";


const API_URL = "http://localhost:5000/api/projets";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            authorization: token ? `Bearer ${token}` : "",
        },
    };
};

const createProjet = async (projetData) => {
    try {
        const response = await axios.post(API_URL, projetData, getAuthHeaders());

        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || "Erreur lors de la creation du projet");
    }
};

const getProjets = async ()=> {
    try{
        const response = await axios.get(API_URL, getAuthHeaders());

        return response.data;
    } catch(err) {
        throw new Error(err.response?.data?.message || "Erreur lors de la recuperation des projets.");
    }
}

export default { createProjet, getProjets };