import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
    orderDate: {
        type: Date,
        default: Date.now()
    },
    payStatus: {
        type: String
    }

}, {
    strict: false    //  this helps to store multiple date fields 
})

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;