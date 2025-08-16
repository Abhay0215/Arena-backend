const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema({
    photo: {
        type: String,
        required: true,
    },
    arena: {
        type: String,
        required: true
    },
    game: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: [String],
        required: true
    },
    location: { 
        type: String, 
        required: true 
    },
    lat: {
        type: Number,
        required: true
    },
    lng: {
        type: Number,
        required: true
    },
    // timmings: {
    //     type: String,
    //     required: true
    // },
    spots: {
        type: Number,
        required: true
    },
});

module.exports = mongoose.model('Listing', ListingSchema);