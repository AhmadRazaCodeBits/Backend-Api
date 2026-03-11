const User = require("../Models/User");
const craeteUser = async (req,res) => {
    const {name,email,password} = req.body;
    try {
        const user = await User.create({name,email,password});
        res.status(201).json(user),user;
    } catch (error){
        res.status(400).json({message : "User creation failed"})
    }
};

module.exports = { craeteUser };
const getuser =async (req,res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({message : "Failed to fetch users"})
    }
}

module.exports = { craeteUser, getuser };