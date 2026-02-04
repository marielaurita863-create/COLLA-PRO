import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connection from './config/db.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();
const app= express();

// middlewares
app.use(express.json());
app.use(cors());

//route de base
app.get('/',(req, res) => {
    res.send({message: "API backend MERN operationnelle."});
});
app.use("/api/auth", authRoutes);

//connexion mongoDB
connection();

//lancer le serveur
const port = process.env.port || 5000;
app.listen(port, () => {
    console.log(` 🤯 serveur backend sur le port ${port}`);
    console.log(`🤗 acceder a http://localhost:${port}`);
})




