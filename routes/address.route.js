import express from 'express'
import { addAddress, getAddress } from '../controllers/address.controller.js';
import { auth } from '../middleware/auth.middleware.js';

const router = express.Router();

//address add
router.post('/add', auth, addAddress);

//get address
router.get('/get', auth, getAddress);


export default router;