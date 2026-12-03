import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
    getAllProducts as getAllProductsService,
    getProductById as getProductByIdService,
    createProduct as createProductService,
    deleteProduct as deleteProductService
} from '../services/products.service.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export const bienvenida = (req, res) => {
    res.sendFile(join(__dirname, '../public/bienvenida.html'));
};

export const getAllProducts = async (req, res, next) => {
    try {
        const precio = req.query.precio !== undefined
            ? Number(req.query.precio)
            : undefined;
        const cantidad = req.query.cantidad !== undefined
            ? Number(req.query.cantidad)
            : undefined;

        if (
            (req.query.precio !== undefined && !Number.isFinite(precio)) ||
            (req.query.cantidad !== undefined && !Number.isFinite(cantidad))
        ) {
            return res.status(400).json({
                error: 'precio y cantidad deben ser números'
            });
        }

        const productos = await getAllProductsService({ precio, cantidad });
        res.status(200).json(productos);
    } catch (error) {
        next(error);
    }
};

export const getProductById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const product = await getProductByIdService(id);
        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404).json({ message: 'Producto no encontrado' });
        }
    } catch (error) {
        next(error);    
    }
};

export const createProduct = async (req, res, next) => {
    try {
        const productData = {
            ...req.query,
            ...(req.body ?? {})
        };

        if (!productData.nombre || !productData.cantidad || !productData.precio) {
            console.log('Hay datos faltantes en la solicitud:', productData);
            return res.status(400).json({ message: 'Faltan campos obligatorios' });

        }
            const newProduct = await createProductService({
                nombre: productData.nombre,
                cantidad: parseInt(productData.cantidad),
                precio: parseFloat(productData.precio),
                descripcion: productData.descripcion ?? '',
                color: productData.color ?? '',
                volumen: productData.volumen ?? '',
                categoria: productData.categoria ?? ''
             });
        res.status(201).json(newProduct);
    } catch (error) {
        next(error);
    }
};

export const deleteProduct = async (req, res, next) => {
    try {
        const id = req.params.id;
        await getProductByIdService(id).then(product => {
            if (!product) {
                return res.status(404).json({ message: 'Producto no encontrado' });
            }
        });
        console.log(`Intentando eliminar producto con ID: ${id}`);
        await deleteProductService(id);
        res.status(200).json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar el producto:', error);
        next(error);
    }
};