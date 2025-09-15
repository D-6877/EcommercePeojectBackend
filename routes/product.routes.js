import express from 'express'
import { addProduct, deleteProduct, getProductById, getProducts, updateProduct } from '../controllers/product.controller.js';
import upload from '../middleware/multerAndCloudinary.config.js';



const router = express.Router();

//add product
router.post('/add', upload.single('image'), addProduct);

//get products
router.get('/all', getProducts);

//single product
router.get('/:id', getProductById);

//updtae product
router.put('/:id', updateProduct);


//delete product
router.delete('/:id', deleteProduct);


export default router;
