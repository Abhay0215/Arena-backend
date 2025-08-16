const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
app.use(cors());
const authRoutes = require('./routes/routes');
const fs = require('fs');
const uploadDir = './uploads';
// const feildRoutes = require('./routes/feild');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const port = 5000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/uploads', express.static('uploads'));

// app.use('/up', feildRoutes);

const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.error(' MongoDB Connection Error:', err));

app.listen(port, () => {
  console.log(` Server listening on port ${port}`);
});
