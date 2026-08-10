const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const HttpError = require('../models/http-error');

const User = require('../models/user');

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
            console.log(errors);  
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

    let hashedPassword;
    try{
        hashedPassword = await bcrypt.hash(password, 12);
    } catch (err) {
        const error = new HttpError('Could not create user. Try Again', 500);
        return next(error);
    }

    // if the user does not exist, create a new user.
    const createdUser = new User({
        name, 
        email, 
        image: req.file.path, 
        password: hashedPassword, 
        places: []
    });

    try{
        await createdUser.save();
    } catch (err) {
        const error = new HttpError (
            'Signing up Failed, Try Again', 500
        );
        return next(error);
    }

    //generating a token for the user after successful signup. The token will be used for authentication in future requests.
    let token;
    try{
        token = jwt.sign(
            { userId: createdUser.id, email: createdUser.email }, 
            'supersecret_dont_share', 
            {expiresIn: '1h'}
        );
    } catch (err) {
        const error = new HttpError (
            'Signing up Failed, Try Again', 500
        );
        return next(error);
    }

    res.status(201).json({userId: createdUser.id, email: createdUser.email, token: token}); //201 is status code for created.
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

    if(!existingUser) {
        const error = new HttpError(
            'Invalid Credentials!', 401
        );
        return next(error);
    }

    let isValidPassword = false;
    try{
        isValidPassword = await bcrypt.compare(password, existingUser.password);
    } catch (err) {
        const error = new HttpError('Could not log you in.', 500);
        return next(error);
    }

    if(!isValidPassword) {
        const error = new HttpError(
            'Invalid Credentials!', 401
        );
        return next(error);
    }

    let token;
    try{
        token = jwt.sign(
            { userId: existingUser.id, email: existingUser.email }, 
            'supersecret_dont_share', 
            {expiresIn: '1h'}
        );
    } catch (err) {
        const error = new HttpError (
            'Logging In Failed, Try Again', 500
        );
        return next(error);
    }
    
    res.json({
        userId: existingUser.id,
        email: existingUser.email,
        token: token
    });
};

exports.getUsers = getUsers;
exports.signup = signup;
exports.login = login;