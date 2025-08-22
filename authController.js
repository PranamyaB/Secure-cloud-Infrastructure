const generateToken = require('../utils/generateToken');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  console.log("✅ Login route hit with:", email); 

  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  //console.log("Login body:", email, password); 

  try {
    const user = await User.findOne({ email });
    //console.log("User found:", user);

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials (user not found)' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    //console.log("Password match:", passwordMatch); 

    if (!passwordMatch) {
      return res.status(400).json({ message: 'Invalid credentials (wrong password)' });
    }

    const token = generateToken(user);
    //console.log("Token created:", token); 

    res.status(200).json({ token });
  } catch (err) {
    console.error("Login error:", err); 
    res.status(500).json({ message: 'Server error' });
  }
};
