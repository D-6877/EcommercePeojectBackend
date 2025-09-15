import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'



import { connectDB } from './config/db.js';
import userRouter from './routes/user.routes.js'
import productRoute from './routes/product.routes.js'
import cartRoute from './routes/cart.route.js'
import addressRoute from './routes/address.route.js'
import paymentRouter from './routes/payment.route.js'

dotenv.config();

const app = express();

const PORT = 3000;

//custom middleware
app.use(cors(
    {
        origin: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true
    }
))
app.use(express.json());




//image access

app.use('/uploads', express.static('uploads'));

//user routes
app.use('/api/user/', userRouter);

//product routes
app.use('/api/product', productRoute);

//cart routes
app.use('/api/cart', cartRoute);

//address routes
app.use('/api/address', addressRoute);


//payment routes
app.use('/api/payment', paymentRouter);



app.get('/', (req, res) => {
    res.status(200).json({
        message: "Hello Jee my name is Debsankar "
    })
})


connectDB();

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})