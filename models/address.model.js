import mongoose from "mongoose";


const addressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    fullname: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, },
    pincode: { type: Number, required: true },
    phoneNumber: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now() }
})

const Address = mongoose.model('Address', addressSchema);

export default Address;