const express = require('express');
const getAllUsers = require('../controllers/admin-controller'); 
const router = express.Router();

// Route to get all registered users
router.route('/users').get(getAllUsers);

module.exports = router;