import express from 'express'
import { login, register, allUsers, profile } from '../controllers/user.controller.js';
import { auth } from '../middleware/auth.middleware.js'

const router = express.Router();

//register user
router.post('/register', register);

//login
router.post('/login', login);

//get All users
router.get('/allUsers', allUsers);

//profile 
router.get('/profile', auth, profile)

export default router;

