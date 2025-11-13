import User from "../models/user.model.js"
import bcrypt from "bcrypt"


export const registerUser = async (req, res) => {
try {
const { name, email, password } = req.body;


const userExists = await User.findOne({ email });
if (userExists) return res.status(400).json({ message: 'User already exists' });


const hashedPassword = await bcrypt.hash(password, 10);


const newUser = new User({ name, email, password: hashedPassword });


await newUser.save();
res.status(201).json({ message: 'User registered successfully' });
} catch (error) {
res.status(500).json({ message: 'Server error', error });
}
};