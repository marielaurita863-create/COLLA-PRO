import  { Task } from "../models/Task.js";
import { Projet } from "../models/Projet.js";

export const createTask = async (req, res) => {
    const {title , description, status, priority, assignedTo, dueDate, projetId} = req.body;
    const createdBy = req.user.id;

    try{
        const projet = await Projet.findById(projetId);
        if(!projet) {
            return req.status(404).json({message: "Projet non trouvé"});
        };

        const isMember = projet.owner.equals(createdBy) || projet.members.includes(createdBy);
        const isAdmin = req.user.role == "Admin" || req.user.role == "projet-manager";
        if(!isMember && !isAdmin) {
            return res.status(403).json({message: ' acces non autorise: Vous devez etre au moins PM.'})
        };

        const task = new Task({
            title , 
            description, 
            status, 
            priority, 
            projet: projetId, 
            assignedTo: assignedTo, 
            dueDate, 
            createdBy: createdBy
        })

        const createdTask = await task.save();
        const populatedTask = await Task.findById(createdTask._id)
            .populate("assignedTo", "name email role")
            .populate("createdBy", "name email role");
        res.status(201).json(populatedTask);
    } catch( error) {
        console.error("Erreur detaillée: ", error.message);
        res.status(500).json({message: "Erreur serveur lors de la creation de la tache"});
    }
};

export const getTasksByProjet = async (req, res) => {
    const { projetId } = req.params;
    const userId = req.user.id;

    try{
        const projet = await Projet.findById(projetId);
        if(!projet) {
            return res.status(404).json({message: "Projet non trouvé"});
        };
        const isMember = projet.owner.equals(userId) || projet.members.includes(userId);
        const isAdmin = ["admin", "projet-manager"].includes(req.user.role);

        if(!isMember && !isAdmin) {
            return res.status(403).json({message: "Accés non autorisé: Vous devez etre membre de ce projet."});
        };

        const tasks = await Task.find({projet: projetId})
        .populate("assignedTo", "name email role")
        .populate("createdBy", "name email role")
        .sort({createdAt: -1});

        res.status(200).json(tasks);

    }catch(error) {
        console.error(error.message);
        res.status(500).send("Erreur serveur lors de la recuperation des taches.");
    };
};

export const updateTask = async (req, res) => { 
    const {title, description, status, priority, assignedTo, dueDate} = req.body;

    try {
        const task = await  Task.findById(req.params.id);
        if(!task) {
            return res.status(404).json({message: "Tache non trouvée."});
        }

        //Verifiont que l'utilisateur est membre du projet

        const projet = await Projet.findById(task.projet);
        const isMember = projet.owner.equals(req.user.id) || projet.members.includes(req.user.id);
        const isAdmin = ['admin', 'project-manager'].includes(req.user.role);
        if(!isMember && !isAdmin) {
            return res.status(403).json({message: "accès non autorisé."});
        }

        task.title= title || task.title;
        task.description= description || task.description;
        task.status= status || task.status;
        task.priority= priority || task.priority;
        task.dueDate=dueDate || task.dueDate;
        task.assignedTo= assignedTo || task.assignedTo;

        const updade = await task.save();
        const populated = await Task.findById(updade._id)
        .populate("assignedTo", "name email role")
        .populate("createdBy", "name email role");

        res.json(populated);
    }catch(error) {
        console.error(error);
        res.status(500).json({message: "Erreur serveur lors de la mise à jour de la tache."});
    }

};

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if(!task) {
            return res.status(404).json({message: "tache non trouvée"});
        }

        //seuls le proprietaire et les admins peuvent supprimer une tache
        const projet = await Projet.findById(task.projet);
        const isOwner = projet.owner.equals(res.params);
        const isAdmin = ['admin', 'projet-manager'].includes(req.user.role);
        if(!isOwner && !isAdmin) {
            return res.status(403).json({messsage: "Accès non autorisé"});
        }

        await task.deleteOne();
        res.status(200).json({message: "Tache supprimée avec succèe"});
    }catch(error) {
        console.error(error);
        res.status(500).json({message: "Erreur serveur lors de la suppression de la tache."});
    }
};