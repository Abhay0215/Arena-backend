const bcrypt = require("bcryptjs");
const User = require('../models/user');
const jwt = require('jsonwebtoken');

// Register
  const registerUser = async (req, res) => {
  const { email, name, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = await User.create({
      email,
      name,
      password: hashedPassword
    });

    return res.status(200).json({ message: 'User created successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server Error' });
  }
  };  

// Login
  const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {       
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Login successful
    let jwtSecretKey = process.env.JWT_SECRET_KEY;
    let data = {
        time: Date(),
        userId: 12,
        expiresIn:'1h',
    }
    const token = jwt.sign(data, jwtSecretKey);
    res.status(200).json({ message: 'Login successful', user: { name: user.name, email: user.email }, token  });
    // console.log(token,`generated ${token}`)
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server Error' });
  }
  };

module.exports = { registerUser, loginUser };
