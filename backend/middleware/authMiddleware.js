import JWT from "jsonwebtoken";


const protect = async (req, res, next) => {

    
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Acces non autorise: token manquant" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = JWT.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id, role: decoded.role };
        next();
    } catch (error) {
        return res.status(401).json({ message: "Acces non autorise: token invalide ou expire" });
    }
};

export { protect };
