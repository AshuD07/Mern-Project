const express = require('express'); // this line imports the Express library, which is a web application framework for Node.js. It allows you to create web servers and APIs easily.

const placesControllers = require('../controllers/places-controllers');

const router = express.Router(); // this line creates a new router object using the Express Router class. A router is a way to define routes for your application, allowing you to handle different HTTP requests (like GET, POST, etc.) for specific paths.

// '/:pid' is a route parameter that allows you to capture a value from the URL. In this case, it represents the ID of a place. When a GET request is made to '/api/places/:pid', the value of ':pid' will be accessible in the request object (req.params.pid). This allows you to retrieve specific data based on the provided ID.
// there can br multiple p1,p2,p3....so instead of separate /:p1,/:p2,.. we use /:pid to capture any place id dynamically.
router.get('/:pid', placesControllers.getPlaceById);

// getting a place by userId:
router.get('/user/:uid', placesControllers.getPlaceByUserId );

module.exports = router; //exports the router object so it can be mounted by app.js.