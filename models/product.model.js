import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    qty: { type: Number, default: 1 },
    imgsrc: { type: String },

    createdAt: { type: Date, default: Date.now() },

})

const Product = mongoose.model('Product', productSchema);
export default Product;