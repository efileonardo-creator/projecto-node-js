import express from 'express'; 
import {authentication} from '../middlewares/authentication.js';

const router = express.Router(); 

import { 
    getAllProducts,
    getProductById, 
    createProduct ,
    deleteProduct,
    bienvenida
} from '../controllers/productos.controller.js'; 

router.get('/', bienvenida);

router.get('/productos', getAllProducts); 

router.get('/productos/:id', authentication, getProductById); 

router.post('/productos', authentication, createProduct); 

router.delete('/productos/:id', authentication, deleteProduct);

export default router; 