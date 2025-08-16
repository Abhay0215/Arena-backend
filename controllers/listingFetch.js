const express = require('express');
const router = express.Router();
const Listing = require('../models/listing');

const getListing =  async (req, res) => {
  try {
    const listings = await Listing.find();
    res.json(listings);
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).json({ message: 'Server error fetching listings' });
  }
};

module.exports = getListing;
