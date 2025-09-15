import Payment from "../models/payment.model.js";
import dotenv from 'dotenv'

dotenv.config();

import Razorpay from 'razorpay'

const razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

export const createOrder = async (req, res) => {

    const userId = req.user;
    const { amount, cartItem, userShipping } = req.body;

    try {

        const options = {
            amount: amount * 100,
            currency: 'INR',
            receipt: 'order_rcptId_' + Date.now(),
        }
        const order = await razorpayInstance.orders.create(options);

        res.status(200).json({
            success: true,
            userId,
            order,
            cartItem,
            userShipping,
            payStatus: "created",

        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error from create order",
            error: error.message
        })
    }
}



//verify payment 
export const verifyPayment = async (req, res) => {
    try {

        const userId = req.user;

        const { orderId, paymentId, signature, amount, orderItems, userShipping } = req.body;

        const payment = new Payment({
            orderId,
            paymentId,
            signature,
            amount,
            orderItems,
            userId,
            userShipping,
            payStatus: "paid",
            shipStatus: "pending"

        })
        await payment.save()

        res.status(200).json({
            success: true,
            messgae: "Payment successfull",
            payment
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            "message": "error from payment verify",
            error: error.message
        })
    }
}


//user specific order
export const userOrder = async (req, res) => {
    try {

        // const userId = req.user._id.toString();

        // console.log(userId);


        // const orders = await Payment.find({ userId: userId }).sort({ orderDate: -1 })
        const orders = await Payment.find({ "userId._id": req.user._id }).sort({ orderDate: -1 });

        res.status(200).json(orders)

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error from order confermation",
            error: error.message
        })
    }
}


export const allOrders = async (req, res) => {
    try {

        const orders = await Payment.find();

        res.status(200).json({
            message: "User all orders",
            orders
        })

    } catch (error) {
        res.status(500).json({
            "message": "error from the fetch all orders",
            error: error.message
        })
    }
}


export const changeStatus = async (req, res) => {
    try {

        const { id } = req.params;
        const { shipStatus } = req.body;

        const order = await Payment.findByIdAndUpdate(id, { shipStatus }, { new: true });

        res.status(200).json({
            message: "Status Change successfully",
            order
        })

    } catch (error) {
        res.status(500).json({
            message: "Error from the change status of the order",
            error: error.message
        })
    }
}