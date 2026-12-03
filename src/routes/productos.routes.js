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

router.get('/items', authentication, getAllProducts); 

router.get('/items/:id', authentication, getProductById); 

router.post('/items', authentication, createProduct); 

router.delete('/items/:id', authentication, deleteProduct);

export default router; 