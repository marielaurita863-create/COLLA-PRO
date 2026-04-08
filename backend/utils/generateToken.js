import jwt from 'jsonwebtoken';

const generateToken = (id, role) => {
    return jwt.sign(
        {id, role},
        process.env.jwt_SECRET,
        {expiresIn: '30d'}
    );
}
    
export default generateToken;