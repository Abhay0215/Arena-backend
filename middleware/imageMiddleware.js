const express = require('express');
const multer = require('multer');
const path = require('path');
const Listing = require('../models/listing');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); 
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

const uploadSingle = upload.single("photo");

const feilds = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const imagePath = `/uploads/${req.file.filename}`;

    const newListing = new Listing({
      photo: imagePath,
      arena: req.body.arena,
      game: req.body.game,
      date: req.body.date,
      time: req.body.time,
      location: req.body.location,
      lat: req.body.lat,
      lng: req.body.lng,
      timmings: req.body.timmings,
      spots: req.body.spots,
    });

    const savedListing = await newListing.save();

    console.log('Listing saved:', savedListing);
    res.status(201).json({ message: 'Field saved successfully', field: savedListing });
  } catch (error) {
    console.error('Error saving field:', error);
    res.status(500).json({ message: 'Error saving field' });
  }
};


const uploadFeilds = [uploadSingle, feilds];

module.exports = uploadFeilds;