import expressAsyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken"

// @des user Login with password
// @route post user/login
// @access public 
export const getLoginUser = expressAsyncHandler(async (req, res) => {
    const userData = req.body;
    const { userName, password, accessKey } = userData;
    if (!userName || !password || accessKey) {
        return res.status(400).json({ message: "Username or Password is invalid!" });
    }

    const foundUser = await User.findOne({ userName });

    if (!foundUser) {
        return res.status(400).json({ message: '👤 User is not present in our system!' });
    }

    const isPasswordMatch = await bcrypt.compare(password, foundUser.password);
    if (!isPasswordMatch) {
        return res.status(401).json({ message: '❌ Invalid credentials!' });
    }
    

    if (foundUser && isPasswordMatch) {
        const accessToken = jwt.sign(
            { id: foundUser.id, userName: foundUser.userName }, // payload
            process.env.ACCESS_TOKEN_KEY, // token key
            { expiresIn: '1h' } // token expiry
        )

        return res.status(200).json({
            message: '✅ User login successful!',
            user: {
                id: foundUser._id,
                userName: foundUser.userName,
                email: foundUser.email,
                accessToken: accessToken
            }
        });
    }else {
        return res.status(401).json({message: "Not valid user!"});
    }


})

// @desc Current User Info
// @route POST user/current
// @access Private
export const getCurrentUser = expressAsyncHandler(async (req, res) => {
    res.status(200).json(req.userName);
    // const userId = req.params.id;
    // const user = await User.findById(userId);

    // if (!user) { return res.status(401).json({ message: `👤 User not found` }); }

    // res.status(200).json({
    //     message: `👤 User ID: ${userId}`,
    //     user,
    // });
})

// @desc Get All User
// @route Get User
// @access public
export const getAllUser = expressAsyncHandler(async (req, res) => {
    const users = await User.find();
    res.status(200).json(users);
})


// @desc Get User by id
// @route Get user/:id
// @access public
export const getUser = expressAsyncHandler(async (req, res) => {
    const userId = req.params.id;
    const user = await User.findById(userId);

    if (!user) { return res.status(401).json({ message: `👤 User not found` }); }

    res.status(200).json({
        message: `👤 User ID: ${userId}`,
        user,
    });
})

// @desc Register user
// @route POST  user/register
// @access public
export const registerUser = expressAsyncHandler(async (req, res) => {
    const userData = req.body;
    const { userName, email, password } = userData;

    if (!userName || !email || !password) { return res.status(400).json({ message: '❌ Username, Email and Password are required' }); }

    const userAvailable = await User.findOne({ email });
    if (userAvailable) {
        return res.status(400).json({ message: '👤 User is already registered!' });
    }

    const hashedPassword = await bcrypt.hash(password, 10); //fnBcrypt(password);

    const newUser = await User.create({
        userName,
        email,
        password: hashedPassword,
    });

    if (newUser) {
        res.status(201).json({
            message: `👤 User registered successfully!`,
            id: newUser.id,
            email: newUser.email
        });
    } else {
        res.status(400).json({
            message: "User data is not valid!"
        })
    }

})

// @desc Update User
// @route PUT user/:id
// @access public
export const updateUser = expressAsyncHandler(async (req, res) => {
    const userId = req.params.id;
    const user = await User.findById(userId);

    if (!user) {
        return res.status(404).json({ message: '❌ User Not Found' })
    }

    const updatedUser = await User.findByIdAndUpdate(userId, req.body, { new: true });

    res.status(200).json({
        message: `✅ User ID: ${userId} Updated`,
        updatedUser: updatedUser
    })

})


//@desc delete user
//@route DELETE user/:id
//@access public
export const deleteUser = expressAsyncHandler(async (req, res) => {
    const userId = req.params.id;
    const userIndex = await User.findByIdAndDelete(userId);

    if (!userIndex) {
        return res.status(404).json({ message: '❌ User Not Found' });
    }

    res.status(200).json({
        message: `❌ User ID: ${userId} Deleted`
    })

})




