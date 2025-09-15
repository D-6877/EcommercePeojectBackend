import express from 'express'
import { auth } from '../middleware/auth.middleware.js'
import { allOrders, changeStatus, createOrder, userOrder, verifyPayment } from '../controllers/payment.controller.js';

const router = express.Router();


//checkout
router.post('/createOrder', auth, createOrder);


//verify payment
router.post('/verify', auth, verifyPayment);

//user order
router.get('/userOrder', auth, userOrder);

//all orders
router.get('/all', auth, allOrders);

//change status
router.put('/:id', auth, changeStatus);


export default router;
