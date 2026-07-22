const { ExpressValidator } = require('express-validator');
const HttpError = require('../models/http-error');
const uuid = require('uuid');

const { validationResult } = require('express-validator');
const Place = require('../models/place');
const User = require('../models/user');

const mongoose = require('mongoose');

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

const getPlaceById = async (req, res, next) => { //get method takes two arguments: the path and a callback function. The path '/' means that this route will be triggered when a GET request is made to the root URL of the router. The callback function takes three parameters: req (the request object), res (the response object), and next (a function to pass control to the next middleware).
                                         //get is used to handle HTTP GET requests, which are typically used to retrieve data from the server. In this case, when a GET request is made to the root URL of the router, the callback function will be executed.
   const placeId = req.params.pid; // simply explaining that this line retrieves the value of the route parameter ':pid' from the request object (req.params) and assigns it to the variable placeId. This allows you to access the specific place ID that was provided in the URL when making the GET request.

   let place;
   try{
       place = await Place.findById(placeId);
   } catch (err) {
    const error = new HttpError(
        'Something went wrong, could not find a place.', 500
    );
    return next(error);
   }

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
    const error = new HttpError('Could not find a place for the provided id', 404);
    return next(error);
   }

   res.json({place: place.toObject( {getters: true} ) });  //this line sends a JSON response back to the client with the place data. The place.toObject({ getters: true }) method converts the Mongoose document (place) into a plain JavaScript object, and the { getters: true } option ensures that any virtual properties defined in the schema are included in the output. The resulting object is then wrapped in another object with a key of place, which is sent as the response.

   //the get request consists response, it is necessary to send a response back to the client after handling a GET request. 
}

const getPlacesByUserId = async (req, res, next) => {
    const userId = req.params.uid;
    
    let places;
    try{
         places = await Place.find({ creator: userId });
    } catch(err) {
        const error = new HttpError(
            'Fetching Places Failed!', 500
        )
        return next(error);
    }
    // using DUMMY_PLACES.filter() is used instead of DUMMY_PLACES.find() because we want to retrieve all the places created by a specific user, not just the first one. 
    // The filter method returns a new array containing all the elements that satisfy the provided condition (in this case, where the creator property matches the userId). This allows us to get all the places associated with a particular user.

    if(!places || places.length === 0) {
    //    const error = new Error('Could not find a place for the provided user id.');
    //    error.code = 404;
    //    return next(error); // next is used instead of throw error because we want to pass the error to the next middleware function for centralized error handling. This allows us to handle errors in a consistent way across the application.

    // using http-error.js
    return next(new HttpError('Could not find a place for the provided id', 404))
    }

    res.json({ places: places.map(place => place.toObject({ getters: true })) });
}

const CreatePlace = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log(errors);  // in terminal it shows what error actually occureed.
        throw new HttpError('Invalid inputs passed, please check input', 422);
    }

    const { title, description, address, creator, location, coordinates } = req.body; // requested data is sent in the body of the request.
    const placeLocation = location || coordinates; // support both `location` and `coordinates` payloads.

    const CreatedPlace = new Place({
        title,
        description,
        address,
        location: placeLocation,
        image: 'https://images.unsplash.com/photo-1508094214466-708a7d21c5c0?q=80&w=1161&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        creator
    });

    //checking if the user exists or not. if the user does not exist, we will not allow the user to create a place.
    let user;
    try{
        user = await User.findById(creator);
    } catch(err) {
        const error = new HttpError(
            'creating place failed, please try again.', 500
        );
        return next(error);
    }
    if(!user){
        const error = new HttpError(
            'Could not find user for provided Id', 404
        )
        return next(error);
    }
    console.log(user);

    // Using transactions to ensure that both the place creation and the user update (adding the place to the user's places array) are treated as a single atomic operation. 
    // This means that either both operations succeed, or neither does, maintaining data consistency.
    try{  
        const sess = await mongoose.startSession();
        sess.startTransaction();
        await CreatedPlace.save({ session: sess });
        user.places.push(CreatedPlace);
        await user.save({ session: sess });
        await sess.commitTransaction();
    } catch (err) {
    console.error(err);
    return next(err);
 }

    res.status(201).json({place: CreatedPlace}); //this line sends a response back to the client with a status code of 201 (Created) and a JSON object containing the newly created place. 
    // The res.status(201) sets the HTTP status code to 201, indicating that a new resource has been successfully created. The res.json({place: CreatedPlace}) sends the CreatedPlace object as a JSON response to the client, allowing them to see the details of the newly created place.
}

const updatePlace = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log(errors);  // in terminal it shows what error actually occureed.
        return next(
        new HttpError('Invalid inputs passed, please check input', 422)
        );
    }

    const { title, description } = req.body;
    const placeId = req.params.pid;  // accepting id from url 

    // the logic behind the updation is that we will save the updated data in a new variable called updatedPlace and then we will replace the old data with the new data in the DUMMY_PLACES array. 
    // This way we can update the data without losing the old data.
    // spread operator is used to create a new object with the same properties as the old object, and then we can overwrite the properties that we want to update. This way we can keep the old data intact and only update the properties that we want to change.
    // const updatedPlace = { ...DUMMY_PLACES.find(p => p.id === placeId)};
    // const placeIndex = DUMMY_PLACES.findIndex(p => p.id === placeId); //findIndex method is used to find the index of the place object in the DUMMY_PLACES array that matches the provided placeId. This index will be used to update the specific place in the array.

    let place;
    try {
        place = await Place.findById(placeId);
    } catch (err) {
        const error = new HttpError(
            'Something went wrong, Could not update place.', 500
        );
        return nex(error);
    }

    place.title = title;
    place.description = description;

    // storing the updated place
    try{
        await place.save();
    } catch {
            const error = new HttpError(
            'Something went wrong, Could not update place.', 500
        );
        return nex(error);
    }

    res.status(200).json({place: place.toObject({ getters: true }) });
};

// the filter method returs a new array. if we return true for a specific element, that element will be included in the new array. if we return false, that element will be excluded from the new array.
const deletePlace = async (req, res, next) => {
    const placeId = req.params.pid;

    let place;
    try{
        place = await Place.findById(placeId);
    } catch (err) {
        const error = new HttpError(
            'Something went wrong! Could not delete.', 500
        );
        return next(error);
    }

    try{ //remove method is used to delete the place from the database. 
       await place.deleteOne();
    } catch (err) {
        const error = new HttpError(
            'Something went wrong! Could not delete.', 500
        );
        return next(error);
    }
    res.status(200).json({message: 'Deleted'})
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