import React, { useState, useEffect } from "react";
import { useParams, useNavigate, } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import projetService from "../services/projetService";
import taskService from "../services/taskService";


const ProjetDetails = () => {
    const { projetId } = useParams();
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [projet, setProjet] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    // State pour la modification dune tache
    const [editingTask, setEditingTask] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [editStatus, setEditStatus] = useState('');
    const [editPriority, setEditPriority] = useState('');
    const [editAssignedTo, setEditAssignedTo] = useState('');
    const [editDueDate, setEditDueDate] = useState('');

    const loadProjetDetails = async () => {
        try {
            const allProjets = await projetService.getProjets();
            const projet = allProjets.find((p) => p._id === projetId);
            if (!projet) {
                setError("projet non trouvé ou alors accès refusé");
                setLoading(false);
                return;
            };

            setProjet(projet);


            // Charger les taches assignées au projet
            const projetTasks = await taskService.getTasksByProjet(projetId);
            console.log(projetTasks);

            setTasks(projetTasks);

            setError('');
        } catch (error) {
            setError(error.message || "Erreur lors du chargement des details de projet.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProjetDetails()
    }, [projetId]);

    if (loading) {
        return <div className="">chargement ...</div>
    };

    if (error || !projet) {
        return <div className="error-message">{error}</div>
    };

    const handleTaskcreated = (newTasks) => {
        setTasks([newTasks, ...tasks]);
    };

    const handleEditClick = (task) => {
        setEditingTask(task._id);
        setEditTitle(task.title)
        setEditDescription(task.description);
        setEditStatus(task.status);
        setEditPriority(task.priority);
        setEditAssignedTo(task.assignedTo ? task.assignedTo._id : '');
        setEditDueDate(task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '');
    };

    // annuler la modification
    const handleCancelEdit = () => {
        setEditingTask(null);
    };

    // sauvegarder les modifications
    const handleSaveTask = async (taskId) => {
        try{
            const updated = await taskService.updateTask(taskId, {
                title: editTitle,
                description: editDescription,
                status: editStatus,
                priority: editPriority,
                assignedTo: editAssignedTo || null,
                dueDate: editDueDate,

            });
            setTasks(tasks.map((t) => (t._id === taskId ? updated :t)));
            setEditingTask(null);
        } catch(error) {
            setError(`Erreur lors de la mise à jour de la tache ${taskId}`);
        }
    };
    
    const handleDeleteTask = async (taskId) => {
        if(!window.confirm("Supprimer cette tache ?")) return;
        try{
            await taskService.deleteTask(taskId);
            setTasks(tasks.filter((t) => t._id === taskId));
            }catch(error) {
                console.error(error);
                setError("Erreur lors de la suppression de la tache.");
            }
        }
    

    const allMembers = [projet.owner, ...projet.members.filter((e) => e._id !== projet.owner._id)];

    return (
        <div className="p-8">
            <header className="flex justify-between item-center ">
                <div className="projet-basic-info">
                <h2 className="text-3xl font-bold mb-2">{projet.title}</h2>
                <p className="text-dark-500 mb-6">{projet.description}</p>
                </div>

                <button
                    className="btn btn-green rounded-full "
                    onClick={() => navigate("/dashboard")}>
                    tableau de bord
                </button>
                </header>

            
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* colonne 1: Formulaire de creation des taches */}
                <div className="lg:col-span-1">
                    <TaskForm projetId={projetId} onTaskCreated={handleTaskcreated} projetMembers={allMembers} />
                </div>

                {/* colonne 2: Liste des taches */}
                <div className="lg:col-span-1 p-4">
                    <h2 className="text-xl font-semibold mb-4">
                        ({tasks.length}) Taches pour le projet {projet.title}
                    </h2>
                    {!tasks || tasks.length === 0 ? (
                        <p> Aucune tache pour le moment. </p>
                    ) : (
                        <div className="space-y-3 ">
                            {tasks.map((task) => (
                                <div key={task._id} className="card">
                                    <div className="flex  justify-between items-start pb-3 border-b border-dark-300">
                                        <h3 className="font-semibold">{task.title}</h3>
                                        <div className="flex gap-1 ">
                                            <button
                                                className="btn btn-yellow btn-xs"
                                                onClick={() =>
                                                    handleEditClick(task)}>
                                                Modifier
                                            </button>
                                            <button
                                                className="btn btn-red btn-xs"
                                                onClick={() =>
                                                    handleDeleteTask(task._id)}>
                                                Supprimer
                                            </button> 
                                        </div>
                                    </div>
                                    <p className="text-sm text-dark-500 mb-2 py-3 border-b border-dark-300">
                                        {task.description}
                                        </p>

                                    {/* Modification inline */}

                                    {editingTask === task._id ? (
                                        <div className=" mt-2 space-y-2">
                                            <div className="">
                                                <label className="form-label-xs">Titre : </label>
                                                <input type="text" className="form-input form-field-xs w-full"
                                                    value={editTitle}
                                                    onChange={(e) => setEditTitle(e.target.value)}
                                                    required />
                                            </div>

                                            <div className="">
                                                <label className="form-label-xs">Description : </label>
                                                <textarea value={editDescription}
                                                    onChange={(e) => setEditDescription(e.target.value)}
                                                    className="form-input form-field-xs w-full"
                                                    required>
                                                </textarea>
                                            </div>

                                            <div className="">
                                                <label className="form-label-xs">Priorité : </label>
                                                <select className="form-input form-field-xs w-full" value={editPriority}
                                                    onChange={(e) => setEditPriority(e.target.value)}>
                                                    <option value="low">Basse</option>
                                                    <option value="medium">Moyenne</option>
                                                    <option value="high">Haute</option>
                                                    <option value="urgent">Urgente</option>
                                                </select>
                                            </div>

                                            <div className="">
                                                <label className="form-label-xs">Status : </label>
                                                <select className="form-input form-field-xs w-full" value={editStatus}
                                                    onChange={(e) => setEditStatus(e.target.value)}>
                                                    <option value="to-do">à faire</option>
                                                    <option value="in-progress">En cours</option>
                                                    <option value="testing">En test</option>
                                                    <option value="done">Terminé</option>
                                                </select>
                                            </div>

                                            <div className="">
                                                <label className="form-label-xs">Echeance : </label>
                                                <input type="date" className="form-input form-field-xs w-full"
                                                    value={editDueDate}
                                                    onChange={(e) => setEditDueDate(e.target.value)}
                                                    required />
                                            </div>

                                            <div className="">
                                                <label className="form-label-xs">Assigne à : </label>
                                                <select className="form-input form-field-xs w-full" value={editAssignedTo}
                                                    onChange={(e) => setEditAssignedTo(e.target.value)}>
                                                    <option value="">Non assigné</option>
                                                    {allMembers && allMembers.map((member) => (
                                                        <option value={member._id} key={member._id}>
                                                            {member.name || member.role}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex gap-1 justify-end">
                                                <button
                                                    className="btn btn-red btn-xs"
                                                    onClick={handleCancelEdit}>
                                                    Annuler
                                                </button>
                                                <button
                                                    className="btn btn-green btn-xs"
                                                    onClick={() => handleSaveTask(task._id)}>
                                                    Modifier
                                                </button>

                                            </div>
                                        </div>
                                    ) : (


                                        <p className="text-sm">
                                            <strong>Status:</strong> {task.status} |
                                            <strong>Priorité:</strong> {task.priority} |
                                            <strong>Assigne à:</strong> {task.assignedTo ? (task.assignedTo.name || task.assignedTo.email) : "non assigne"} |
                                            <strong>Echeance:</strong> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "Aucune"}
                                        </p>

                                    )}
                                </div>
                            ))}
                        </div>

                    )}

                    {/* colonne 3: membres du projet */}
                    <div className="lg:col-span-1 p-4">
                        <h2 className="text-xl font-semibold mb-4"> Membres du projet </h2>
                        <h5 className="mb-3 text-base">
                            crée par: <strong> {projet.owner.name || projet.owner.username}</strong> ({projet.owner.role})
                        </h5>
                        <h6 className="font-semibold text-base">Membres</h6>
                        <ul role="list" className="list-disc px-4">
                            {allMembers.map((member) => (
                                <li key={member._id} className="mb-2 text-sm font-semibold">
                                    <div className="flex justify-between items-center w-full">
                                        <h3 className="tracking-tight">{member.name || member.email}</h3>
                                        <p className="text-green-500">{member.role}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    );
};


export default ProjetDetails;
