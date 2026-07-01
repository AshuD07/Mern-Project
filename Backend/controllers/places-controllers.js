const HttpError = require('../models/http-error');


const DUMMY_PLACES = [{
    id:'p1',
    title: 'Empire State Building',
    description: 'One of the most famous buildings in the US',
    location: {
        lat: 40.7484474,
        lng: -73.9871516
    },
    address: '20 W 34th St, New York, NY 10001',
    creator: 'u1'
}]

const getPlaceById = (req, res, next) => { //get method takes two arguments: the path and a callback function. The path '/' means that this route will be triggered when a GET request is made to the root URL of the router. The callback function takes three parameters: req (the request object), res (the response object), and next (a function to pass control to the next middleware).
                                         //get is used to handle HTTP GET requests, which are typically used to retrieve data from the server. In this case, when a GET request is made to the root URL of the router, the callback function will be executed.
   const placeId = req.params.pid; // simply explaining that this line retrieves the value of the route parameter ':pid' from the request object (req.params) and assigns it to the variable placeId. This allows you to access the specific place ID that was provided in the URL when making the GET request.
   const place = DUMMY_PLACES.find(p => { //this line uses the find method on the DUMMY_PLACES array to search for a place object that matches the provided placeId. The find method takes a callback function that is executed for each element in the array until it finds a match. In this case, it checks if the id property of each place object (p.id) is equal to the placeId.
    return p.id === placeId;
   });

   //Error handling
//    if (!place) {
//      return res
//             .status(404)
//             .json({message: 'Could not find a place for provided id.'});
//    }

   if (!place) {
    // const error = new Error('Could not find a place for the provided id.');
    // error.code = 404;
    // throw error;

    //Using https-error.js 
    throw new HttpError('Could not find a place for the provided id', 404);
   }

   res.json({place: place});  

   //the get request consists response, it is necessary to send a response back to the client after handling a GET request. 
}

const getPlaceByUserId = (req, res, next) => {
    const userId = req.params.uid;
    
    const place = DUMMY_PLACES.find(p =>{
        return p.creator === userId;
    });

    if(!place) {
    //    const error = new Error('Could not find a place for the provided user id.');
    //    error.code = 404;
    //    return next(error); // next is used instead of throw error because we want to pass the error to the next middleware function for centralized error handling. This allows us to handle errors in a consistent way across the application.

    // using http-error.js
    return next(new HttpError('Could not find a place for the provided id', 404))
    }

    res.json({ place });
}

// for single exports: module.exports
// for multiple: 
exports.getPlaceById = getPlaceById;
exports.getPlaceByUserId = getPlaceByUserId;