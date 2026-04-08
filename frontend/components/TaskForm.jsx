import React, { useState } from "react";
import taskService from "../services/taskService.js";

const TaskForm = ({ projetId, onTaskCreated, projetMembers = [] }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [assignedTo, setAssignedTo] = useState('');
    const [priority, setPriority] = useState('medium');
    const [status, setStatus] = useState('to-do');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const taskData = {
            title,
            description,
            priority,
            status,
            dueDate: dueDate ? new Date(dueDate) : null,
            projetId,
            assignedTo: assignedTo || undefined,
        };

        try {
            const createdTask = await taskService.createTask(taskData);
            setTitle('');
            setAssignedTo('');
            setDescription('');
            setPriority('');
            setStatus('to-do');
            setDueDate('');
            setSuccess(true);

            onTaskCreated(createdTask);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 bg-green-100 shadow-2xl rounded-lg mb-6">
            <form onSubmit={handleSubmit} className="task-form">
                <h3 className="text-xl font-semibold mb-5">Creer une nouvelle tache</h3>
                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">Tache creée avec success</p>}

                <div className="form-group">
                    <label htmlFor="" className="form-label">Titre *: </label>
                    <input type="text" className="form-input bg-dark-100 w-full"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Acheter le materiel d'installation"
                        required />
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Description *: </label>
                    <textarea className ="form-input bg-dark-100 w-full"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Decrire la tache ..."
                        required />
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Priorité *: </label>
                    <select className="form-input bg-dark-100 w-full" value={priority}
                        onChange={(e) => setPriority(e.target.value)}>
                        <option value="low">Basse</option>
                        <option value="medium">Moyenne</option>
                        <option value="high">Haute</option>
                        <option value="urgent">Urgente</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Status *: </label>
                    <select className="form-input bg-dark-100 w-full" value={status}
                        onChange={(e) => setStatus(e.target.value)}>
                        <option value="to-do">à faire</option>
                        <option value="in-progress">En cours</option>
                        <option value="testing">Tests</option>
                        <option value="done">Terminé</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Echeance *: </label>
                    <input type="date" className="form-input bg-dark-100 w-full"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        placeholder="Decrire la tache ..."
                        required />
                </div>

                <div className="form-group">
                    <label htmlFor="" className="form-label">Assigne à *: </label>
                    <select className="form-input bg-dark-100 w-full" value={assignedTo}
                        onChange={(e) => setAssignedTo(e.target.value)}>
                        <option value="">Non assigné</option>
                        {projetMembers && projetMembers.map((member) => (
                            <option value={member._id} key={member._id}>
                                {member.name || member.role}
                            </option>
                        ))}
                    </select>
                </div>
                <button className="btn btn-green" type="submit" disabled={loading || !title}>
                    {loading ? "Creer ..." : "Creer la tache"}
                </button>
            </form>
        </div>
    )
};
export default TaskForm;
