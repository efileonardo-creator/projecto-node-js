import { generateToken } from '../utils/token-generator.js'; 

const default_user = { 
    id: 1, 
    email: "user@email.com", 
    password: "strongPass123" 
} 

export async function login(req, res) { 
    const { email, password } = req.body ?? {};
    //console.log('Datos recibidos:', { email, password });
    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
        return res.status(400).json({ message: 'email y password son obligatorios' });
    }


    // Ejemplo de usuario autenticado 
    const user = { id: 1, email };  

    if (email === default_user.email  
    && password === default_user.password) { 

        const token = generateToken(user); 
        console.log('Usuario autenticado, token generado');
        res.json({ token }); 
    } else { 
        console.log('Email o password no proporcionados o inválidos');
        res.sendStatus(401); 
    } 
} 