import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connection from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import projetRoutes from './routes/projetRoutes.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();
const app = express();

// middlewares
app.use(express.json());
app.use(cors({
origin: "http://localhost:5173",
credentials: true
}));

//route de base
app.get('/',(req, res) => {
    res.send({message: "API backend MERN operationnelle."});
});
app.use('/api/auth', authRoutes);
app.use('/api/projets', projetRoutes);
app.use('/api/tasks', taskRoutes);

//connexion mongoDB
connection();

//lancer le serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(` 🤯 serveur backend sur le port ${PORT}`);
    console.log(`🤗 acceder a http://localhost:${PORT}`);
})
