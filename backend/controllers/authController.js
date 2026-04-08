import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const registerUser = async (req, res) => {
    const { name, email, password, password2 } = req.body;

    try {
        // verifier que l'utilisateur n'existe pas
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "cet utilisateur existe deja." });
        }

        // hasher le mot de passe
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // creer une instance du user
        const user = new User({
            name,
            email,
            password: hashedPassword,
        });

        // sauvegarder l'user
        await user.save();

        // reponse en cas de succès
        res.status(201).json({
            token: generateToken(user._id, user.role),
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("erreur register: ", error);
        res.status(500).json({ message: "erreur serveur", error: error.message });
    }
};

const loginUser = async (req, res) => {
    const{email, password} = req.body;

    try {
        // recuperer l'utilisateur qui correspond a l'adresse email
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message: "recherche user"});
        }

        // comparaison de mot de passe au formulaire et de la base de donnees
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.status(400).json({message: "mot de passe incorrect"});
        }

        res.json({
            token: generateToken(user._id, user.role),
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }, 
        });
    }catch (error){
        console.error(error.message);
        res.status(500).send("Erreur du serveur lors de la connexion");
    }
}
export { registerUser, loginUser };
