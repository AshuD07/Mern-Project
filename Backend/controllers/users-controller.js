const { v4: uuidv4 } = require('uuid');
const { validationResult } = require('express-validator');

const HttpError = require('../models/http-error');

const User = require('../models/user');

let DUMMY_PLACES = [{
    id: 'u1',
    name: 'Ashu Dhay',
    email: 'ashu@d.com',
    password: '100'
}];

const getUsers = async (req,res,next) => {
    let users;
    try {
        users = await User.find({}, '-password');  // the second argument '-password' is used to exclude the password field from the returned user documents. the {} returns all the user in the database excluding the password field due to the '-password' argument.
    } catch (err) {
        const error = new HttpError(
            'Fetching users failed, please try again later.', 500
        );
        return next(error);
    }
    res.json({ users: users.map(user => user.toObject({ getters: true }))});
};

const signup = async (req, res, next) => {
    const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log(errors);  // in terminal it shows what error actually occureed.
             return next(
                 new HttpError('Invalid inputs passed, please check input', 422)
             );
    }

    const { name, email, password } = req.body;
    
    // Check if the user already exists 
    let existingUser;
    try{
         existingUser = await User.findOne({ email: email })
    } catch(err) {
        const error = new HttpError(
            'signing up Failed. Try again! ', 500
        );
        return next(error);
    }
    
    if (existingUser) {
        const error = new HttpError(
            'User exists already', 422
        );
        return next(error);
    }

    // id the user does not exist, create a new user.
    const createdUser = new User({
        name, 
        email, 
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800', 
        password, 
        places: []
    });

    try{
        await createdUser.save();
    } catch (err) {
        const error = new HttpError (
            'Signing up Failed, Try Again', 500
        );
    }

    res.status(201).json({user: createdUser.toObject({ getters: true }) }); //201 is status code for created.
    // user: createdUser is the response that will be sent back to the client after a successful signup. It contains the newly created user object, which includes the id, name, email, and password. 
    // This allows the client to have access to the user's information immediately after signing up.
};

const login = async (req, res, next) => {
    const { email, password } = req.body;

    let existingUser;
    try{
        existingUser = await User.findOne({ email: email })
    } catch(err){
        const error = new HttpError(
            'Logging in failed, try Again', 500
        );
        return next(error);
    }

    if(!existingUser || existingUser.password !== password) {
        const error = new HttpError(
            'Invalid Credentials!', 401
        );
        return next(error);
    }
    
    res.json({message: 'Logged In'});
};

exports.getUsers = getUsers;
exports.signup = signup;
exports.login = login;