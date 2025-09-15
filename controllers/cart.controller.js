import { Cart } from '../models/cart.model.js'

//add to cart
export const getTocart = async (req, res) => {
    try {

        const { productId, title, description, price, qty, imgsrc } = req.body;

        const userId = req.user;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({ userId, items: [] })
        }
        const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId)

        if (itemIndex > -1) {
            cart.items[itemIndex].qty += 1;
            cart.items[itemIndex].price += price * qty
        } else {
            cart.items.push({ productId, title, description, price, qty, imgsrc });
        }

        await cart.save();
        return res.status(200).json({
            message: 'Item addedd to cart',
            cart
        })

    } catch (error) {
        res.status(500).json({
            message: "error from cart controller",
            error: error.message
        })
    }
}


//get user cart

export const userCart = async (req, res) => {
    try {
        const userId = req.user;

        // console.log(req.user._id);


        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(400).json({
                message: "Cart is not found..😢"
            })
        }

        return res.status(200).json({
            message: 'User cart',
            cart
        })

    } catch (error) {
        return res.status(500).json({
            message: 'error from get user cart',
            error: error.message
        })
    }
}


//remove product from cart
export const removeProductFromCart = async (req, res) => {
    try {
        const userId = req.user;

        const cart = await Cart.findOne({ userId });

        const { id } = req.params;

        if (!cart) {
            return res.status(400).json({
                message: "Cart is not found..😢"
            })
        }

        cart.items = cart.items.filter((item) => item._id.toString() != id.toString())

        await cart.save();

        return res.status(200).json({
            message: 'product remove from cart',

        })

    } catch (error) {
        return res.status(500).json({
            message: 'error from remove product from cart',
            error: error.message
        })
    }
}


//clear cart
export const clearCart = async (req, res) => {
    try {

        const userId = req.user;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new cart({ userId, items: [] })
        } else {
            cart.items = [];
        }

        await cart.save();

        return res.status(200).json({
            message: "Cart cleared"
        })

    } catch (error) {
        return res.status(500).json({
            message: 'error from clear cart',
            error: error.message
        })
    }
}


//increment quantity of the cart
export const incrementQty = async (req, res) => {
    try {
        const userId = req.user;
        const { productId } = req.body;

        // find user cart
        let cart = await Cart.findOne({ userId });

        // if cart does not exist, create new
        if (!cart) {
            cart = new Cart({ userId, items: [] });
        }

        // find item index
        const itemIndex = cart.items.findIndex(
            (item) => item.productId.toString() === productId.toString()
        );

        if (itemIndex === -1) {
            return res.status(404).json({ message: "Item not found in cart" });
        }

        // increment qty
        cart.items[itemIndex].qty += 1;

        // recalculate price
        const pricePerUnit = cart.items[itemIndex].price / (cart.items[itemIndex].qty - 1);
        cart.items[itemIndex].price = pricePerUnit * cart.items[itemIndex].qty;

        // save changes
        await cart.save();

        res.status(200).json({
            message: "Quantity incremented successfully",
            updatedItem: cart.items[itemIndex],
            fullCart: cart
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error from increment quantity",
            error: error.message
        });
    }
};


//decrement quantity
export const decrementQty = async (req, res) => {
    try {


        const { productId, qty } = req.body;

        const userId = req.user;
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            cart = new Cart({ userId, items: [] })
        }

        const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);

        if (itemIndex === -1) {
            return res.status(404).json({ message: "Item not found in cart" });
        }



        const item = cart.items[itemIndex];
        // console.log(item.qty);




        if (item.qty > qty) {
            const pricePerUnit = item.price / item.qty;
            item.qty -= 1;
            item.price -= pricePerUnit * qty;
        } else {
            cart.items.splice(itemIndex, 1);
        }



        await cart.save();
        res.status(200).json({
            message: 'Item quantity decressed',
            cart
        })
    } catch (error) {
        return res.status(500).json({
            message: 'error from decrement quantity',
            error: error.message
        })
    }
}