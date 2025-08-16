const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');
const authorizeRoles = require('../middleware/authMiddleware');
const uploadFeilds = require('../middleware/imageMiddleware');
const getListing = require('../controllers/listingFetch');


// `````````````````````````User routes`````````````````````
router.route("/register").post(registerUser, authorizeRoles(['admin']));
router.route("/login").post(loginUser);

// `````````````````````````Listing routes`````````````````````
router.route("/upload").post(uploadFeilds);
router.route("/feilds").get(getListing);


module.exports = router;