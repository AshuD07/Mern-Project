const fs = require('fs');

const { ExpressValidator } = require('express-validator');
const HttpError = require('../models/http-error');
const uuid = require('uuid');

const { validationResult } = require('express-validator');
const Place = require('../models/place');
const User = require('../models/user');

const mongoose = require('mongoose');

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
   if (!place) {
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
    if(!places) {
        return next(new HttpError('Fetching places failed, please try again later.', 500));
    }

    res.json({ places: places.map(place => place.toObject({ getters: true })) });
}

const CreatePlace = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log(errors);  
        throw new HttpError('Invalid inputs passed, please check input', 422);
    }

    const { title, description, address } = req.body; // requested data is sent in the body of the request.
    let location;
    if (req.body.location) {
        try {
            location = typeof req.body.location === 'string'
                ? JSON.parse(req.body.location)
                : req.body.location;
        } catch {
            location = undefined;
        }
    }

    const CreatedPlace = new Place({
        title,
        description,
        address,
        location,
        image: req.file.path,
        creator: req.userData.userId
    });

    //checking if the user exists or not. if the user does not exist, we will not allow the user to create a place.
    let user;
    try{
        user = await User.findById(req.userData.userId);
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

    let place;
    try {
        place = await Place.findById(placeId);
    } catch (err) {
        const error = new HttpError(
            'Something went wrong, Could not update place.', 500
        );
        return nex(error);
    }

    if(place.creator.toString() !== req.userData.userId) {
        const error = new HttpError(
            'You cannot Edit this Place', 401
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
        place = await Place.findById(placeId).populate('creator'); // populate method is used to get the user data from the user collection. it will replace the creator id with the actual user data.
    } catch (err) {
        const error = new HttpError(
            'Something went wrong! Could not delete.', 500
        );
        return next(error);
    }

    // if the place does not exist, we will return an error.
    if(!place) {
        const error = new HttpError(
            'Could not find place for this Id', 404
        );
        return next(error);
    }

    if(place.creator.id !== req.userData.userId){
        const error = new HttpError(
            'You cannot delete this place.', 401
        );
        return nex(error);
    }

    const imagePath = place.image;

    try{  //with transactions, we can ensure that both the place deletion and the user update (removing the place from the user's places array) are treated as a single atomic operation. This means that either both operations succeed, or neither does, maintaining data consistency.
        const sess = await mongoose.startSession();
        sess.startTransaction();
        await place.deleteOne({ session: sess });   //Deletes the place inside the transaction.
        place.creator.places.pull(place);       //Removes the place ID from the user's places array in memory.
        await place.creator.save({ session: sess }); //Saves the updated user document inside the same transaction.
        await sess.commitTransaction();   //Place is deleted. && User's places array is updated.
    } catch (err) {
        const error = new HttpError(
            'Something went wrong! Could not delete.', 500
        );
        return next(error);
    }

    fs.unlink(imagePath, err => {
        console.log(err);
    })

    res.status(200).json({message: 'Deleted'})
};

// for single exports: module.exports
// for multiple: 
exports.getPlaceById = getPlaceById;
exports.getPlacesByUserId = getPlacesByUserId;
exports.CreatePlace = CreatePlace;
exports.updatePlace = updatePlace;
exports.deletePlace = deletePlace;