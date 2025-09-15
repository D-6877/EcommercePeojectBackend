import Address from '../models/address.model.js';

//address added
export const addAddress = async (req, res) => {
    try {

        const userId = req.user;
        const { fullname, address, city, state, pincode, phoneNumber } = req.body;

        const userAddress = new Address({ userId, fullname, address, city, state, pincode, phoneNumber });

        await userAddress.save();

        res.status(200).json({
            message: "Address added",
            userAddress
        })


    } catch (error) {
        res.status(500).json({
            message: "error from address",
            error: error.message
        })
    }
}



//get address
export const getAddress = async (req, res) => {
    try {

        const userId = req.user;

        const userAddress = await Address.find({ userId })
            .sort({ createdAt: -1 })   // sort by latest
            .limit(1);                 // only take the latest one

        res.status(200).json({
            message: "User Address",
            userAddress: userAddress[0] || null
        });


    } catch (error) {
        res.status(500).json({
            message: "error from get address",
            error: error.message
        })
    }
}