import jwt from 'jsonwebtoken'; 
import 'dotenv/config'; 

const secret_key = process.env.JWT_SECRET_KEY; 
// Middleware para verificar el token JWT 
export const authentication = (req, res, next) => { 
    const authorization = req.get('authorization');
    if (!authorization) {
        return res.status(401).json({ message: 'Falta el encabezado Authorization' });
    }

    const match = authorization.match(/^Bearer\s+(\S+)$/i);
    if (!match) {
        return res.status(401).json({ message: 'Authorization debe tener el formato Bearer <token>' });
    }

    const token = match[1];
    
    jwt.verify(token, secret_key, (err) => { 
        if (err) return res.sendStatus(403);  
        next(); 
    }); 
} 