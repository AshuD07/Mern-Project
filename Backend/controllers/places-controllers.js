const { ExpressValidator } = require('express-validator');
const HttpError = require('../models/http-error');
const uuid = require('uuid');

const { validationResult } = require('express-validator');

let DUMMY_PLACES = [{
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

const getPlacesByUserId = (req, res, next) => {
    const userId = req.params.uid;
    
    const places = DUMMY_PLACES.filter(p =>{
        return p.creator === userId;
    });
    // using DUMMY_PLACES.filter() is used instead of DUMMY_PLACES.find() because we want to retrieve all the places created by a specific user, not just the first one. 
    // The filter method returns a new array containing all the elements that satisfy the provided condition (in this case, where the creator property matches the userId). This allows us to get all the places associated with a particular user.

    if(!places || places.length === 0) {
    //    const error = new Error('Could not find a place for the provided user id.');
    //    error.code = 404;
    //    return next(error); // next is used instead of throw error because we want to pass the error to the next middleware function for centralized error handling. This allows us to handle errors in a consistent way across the application.

    // using http-error.js
    return next(new HttpError('Could not find a place for the provided id', 404))
    }

    res.json({ places });
}

const CreatePlace = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log(errors);  // in terminal it shows what error actually occureed.
        throw new HttpError('Invalid inputs passed, please check input', 422);
    }

    const {title, description, coordinates, address, creator} = req.body; //requested data is sent in the body of the request, and we can access it using req.body. The destructuring assignment syntax allows us to extract specific properties from the req.body object and assign them to variables with the same names. This makes it easier to work with the data and improves code readability.
    //above line is shortcut for this writing to every property: const title = req.body.title;

    const CreatedPlace = {
        id: uuid(),
        title,          //what we are doning here is creating a new object called CreatedPlace and assigning values to its properties using the shorthand syntax.
        description,    // Instead of writing title: title, description: description, etc., we can simply write title, description, coordinates, address, and creator. 
        location: coordinates, 
        address,
        creator
    };

    DUMMY_PLACES.push(CreatedPlace);  //data is stored in the DUMMY_PLACES array. The push method is used to add the CreatedPlace object to the end of the DUMMY_PLACES array. This simulates storing the new place in a database or data structure.

    res.status(201).json({place: CreatedPlace}); //this line sends a response back to the client with a status code of 201 (Created) and a JSON object containing the newly created place. 
    // The res.status(201) sets the HTTP status code to 201, indicating that a new resource has been successfully created. The res.json({place: CreatedPlace}) sends the CreatedPlace object as a JSON response to the client, allowing them to see the details of the newly created place.
}

const updatePlace = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log(errors);  // in terminal it shows what error actually occureed.
        throw new HttpError('Invalid inputs passed, please check input', 422);
    }

    const { title, description } = req.body;
    const placeId = req.params.pid;  // accepting id from url 

    // the logic behind the updation is that we will save the updated data in a new variable called updatedPlace and then we will replace the old data with the new data in the DUMMY_PLACES array. 
    // This way we can update the data without losing the old data.
    // spread operator is used to create a new object with the same properties as the old object, and then we can overwrite the properties that we want to update. This way we can keep the old data intact and only update the properties that we want to change.
    const updatedPlace = { ...DUMMY_PLACES.find(p => p.id === placeId)};
    const placeIndex = DUMMY_PLACES.findIndex(p => p.id === placeId); //findIndex method is used to find the index of the place object in the DUMMY_PLACES array that matches the provided placeId. This index will be used to update the specific place in the array.
    updatedPlace.title = title;
    updatedPlace.description = description;

    DUMMY_PLACES[placeIndex] = updatedPlace; //replace the old index with updated place

    res.status(200).json({place: updatedPlace});
};

// the filter method returs a new array. if we return true for a specific element, that element will be included in the new array. if we return false, that element will be excluded from the new array.
const deletePlace = (req, res, next) => {
    const placeId = req.params.pid;

    if (!DUMMY_PLACES.find(p => p.id === placeId)) {
        throw new HttpError('Could not find a place for that id.', 404);
    }


    DUMMY_PLACES = DUMMY_PLACES.filter(p => p.id !== placeId);
    res.status(200).json({message: 'DEleted'})
};
// p => p.id !== placeId means that we are checking if the id of the place is not equal to the placeId that we want to delete.
//  If it is not equal, we return true and that place will be included in the new array. If it is equal, we return false and that place will be excluded from the new array.

// for single exports: module.exports
// for multiple: 
exports.getPlaceById = getPlaceById;
exports.getPlacesByUserId = getPlacesByUserId;
exports.CreatePlace = CreatePlace;
exports.updatePlace = updatePlace;
exports.deletePlace = deletePlace;