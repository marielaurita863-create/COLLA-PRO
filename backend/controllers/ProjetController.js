import { Projet } from "../models/Projet.js";

export const createProjet = async (req, res) => {
    const { title, description, dueDate, members } = req.body;

    try {
        const newProjet = new Projet({
            title, description, dueDate,
            members: [req.user.id, ...(members || [])],
            owner: req.user.id, // l'Id vient du middleware 'Projet'
        })

        const projet = await newProjet.save();
        const populatedProjet = await Projet.findById(projet._id).populate('owner', "name email role").populate
            ('members', 'name email role');
        res.status(201).json(populatedProjet);
    } catch (error) {
        console.error();
        res.status(500).json({message: "Erreur du serveur lors de la creation du projet en backend."})
    }

}

export const getProjets = async (req, res) => {
    const userRole = req.user.role;
    const userId = req.user.id;

    let filter = {};

    if(userRole!== 'admin' && userRole!== 'project-manager') {
        filter = {
            $or: [{owner: userId}, {members: userId}],
        };
    }

    try{
        const projets = await Projet.find(filter).sort({createdAt: -1}).populate("owner", 'name email role').
        populate('members', 'name email role');

        res.json(projets);
    }catch(error){
        console.error(error.message);
        res.status(500).send("Erreur du serveur lors de la recuperation des projets");
    }
};  