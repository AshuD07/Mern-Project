const express = require('express'); // this line imports the Express library, which is a web application framework for Node.js. It allows you to create web servers and APIs easily.

const placesControllers = require('../controllers/places-controllers');
const fileUpload = require('../middleware/file-upload');

const { check } = require('express-validator'); // this line imports the 'check' function from the 'express-validator' library. This function is used to validate incoming request data, ensuring that it meets certain criteria before being processed by the server.
const checkAuth = require('../middleware/check-auth');

const router = express.Router(); // this line creates a new router object using the Express Router class. A router is a way to define routes for your application, allowing you to handle different HTTP requests (like GET, POST, etc.) for specific paths.

// getting a place by userId:
router.get('/user/:uid', placesControllers.getPlacesByUserId);

// '/:pid' is a route parameter that allows you to capture a value from the URL. In this case, it represents the ID of a place. When a GET request is made to '/api/places/:pid', the value of ':pid' will be accessible in the request object (req.params.pid). This allows you to retrieve specific data based on the provided ID.
// there can br multiple p1,p2,p3....so instead of separate /:p1,/:p2,.. we use /:pid to capture any place id dynamically.
router.get('/:pid', placesControllers.getPlaceById);

router.use(checkAuth); // All routes after this line are protected by the token and without authoriZAtion cannot be accessed/

// we can add multiple middlewares to a route by passing them as an array. In this case, we are using the 'check' function from 'express-validator' to validate the incoming request data for the 'title' field. If the validation fails, an error will be thrown and the request will not proceed to the controller function.
router.post('/', 
    fileUpload.single('image'),
    [
    check('title').not().isEmpty(), 
    check('description').isLength({min: 5}),
    check('address').not().isEmpty() ] 
    , placesControllers.CreatePlace); 
//reason why no route is added after '/' is because we are creating a new place and we don't need to specify an id for it. The id will be generated automatically when the place is created. The post request is made to the root of the router, which is '/api/places' in this case.
//this is a post request hence when we type api/places in browser it will not work because browser only makes get requests. Postman is used to make post requests.
// in postman we can select post request and type api/places in the url and then in the body we can select raw and json and then we can send the data in json format.
// This data will be sent to the server in the body of the request, and we can access it using req.body in the CreatePlace controller function.
// but when you restart the server, the data will be lost because we are not storing it in a database. We are just storing it in a variable in the server's memory. When the server restarts, the variable is reset and the data is lost.

router.patch('/:pid', [
   check('title').not().isEmpty(),
   check('description').isLength({min: 5})
], placesControllers.updatePlace);

router.delete('/:pid', placesControllers.deletePlace);

module.exports = router; //exports the router object so it can be mounted by app.js.