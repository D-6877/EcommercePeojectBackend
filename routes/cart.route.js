import express from 'express'
import { clearCart, decrementQty, getTocart, incrementQty, removeProductFromCart, userCart } from '../controllers/cart.controller.js';
import upload from '../middleware/multerAndCloudinary.config.js';

import { auth } from '../middleware/auth.middleware.js'


const router = express.Router();


//add to cart 

router.post("/add", auth, getTocart);

//get user cart
router.get('/', auth, userCart);

//increase item quantity
router.post('/incrQty', auth, incrementQty)

//decrease item quantity
router.post('/decrQty', auth, decrementQty)

//clear cart
router.delete('/clear', auth, clearCart);

//remove product from cart
router.delete('/:id', auth, removeProductFromCart);



export default router;
