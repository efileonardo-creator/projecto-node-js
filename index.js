import express from 'express'; 
import bodyParser from 'body-parser';
import cors from 'cors';
import productosRouter from './src/routes/productos.routes.js';
import authRouter from './src/routes/auth.routes.js'; 

const app = express(); 
app.use(bodyParser.json()); 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routers 
app.use('/auth', authRouter); 

// Configurar middleware para servir archivos estáticos 
// Configuración básica: Permitir todos los orígenes 
app.use(cors()); 
// Configuración avanzada: Permitir dominios específicos 
const corsOptions = { 
// Dominios permitidos 
origin: ['http://localhost:3000'], 
// Métodos HTTP permitidos 
methods: ['GET', 'POST', 'PUT', 'DELETE'], 
// Encabezados permitidos 
allowedHeaders: ['Content-Type', 'Authorization'], 
credentials: true // Permitir cookies o credenciales 
}; 
app.use(cors(corsOptions)); 

app.use('/api', productosRouter);
    // Middleware para manejar errores 404 
app.use((req, res, next) => { 
    res.status(404).send('Recurso no encontrado o ruta inválida'); 
}); 

// Middleware para manejar errores 500 
app.use((err, req, res, next) => { 
    console.error(err.stack); 
    res.status(500).send('Error interno del servidor'); 
});

const PORT = 3000; 
app.listen(PORT, () => { 
    console.log(`Servidor en http://localhost:${PORT}/api/`); 
}); 