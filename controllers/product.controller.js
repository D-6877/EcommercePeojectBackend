import Product from "../models/product.model.js"


export const addProduct = async (req, res) => {
    const imageUrl = req.file?.path;
    try {
        const { title, description, price, category, qty } = req.body;

        const product = new Product({
            title,
            description,
            price,
            category,
            qty,
            imgsrc: imageUrl
        });
        await product.save();

        res.status(200).json({
            message: "product added successfully",
            product
        })


    } catch (error) {
        res.status(500).json({
            message: 'error from  create product controller',
            error: error.message
        })
    }
}

//get all products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createAt: -1 })

        res.status(200).json({
            message: 'All products',
            products
        })
    } catch (error) {
        res.status(500).json({
            message: 'error from  get product controller',
            error: error.message
        })
    }
}


//get single product by id
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "Id is not provided"
            })
        }

        const product = await Product.findById(id);

        res.status(200).json({
            message: "Specific Product",
            product
        })

    } catch (error) {
        res.status(500).json({
            message: "error from get single product",
            error: error.message
        })
    }
}


//update product
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;


        if (!id) {
            return res.status(400).json({
                message: "Id is not provided"
            })
        }

        const product = await Product.findByIdAndUpdate(id, req.body, { new: true })

        res.status(200).json({
            message: "Product has been updated ",
            product
        })

    } catch (error) {
        res.status(500).json({
            message: "error from update product",
            error: error.message
        })
    }
}

//delete products
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;


        if (!id) {
            return res.status(400).json({
                message: "Id is not provided"
            })
        }

        const product = await Product.findByIdAndDelete(id)

        res.status(200).json({
            message: "Product has been Deleted ",

        })

    } catch (error) {
        res.status(500).json({
            message: "error from update product",
            error: error.message
        })
    }
}
