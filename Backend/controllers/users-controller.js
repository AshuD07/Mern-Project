const { v4: uuidv4 } = require('uuid');

const HttpError = require('../models/http-error');

let DUMMY_PLACES = [{
    id: 'u1',
    name: 'Ashu Dhay',
    email: 'ashu@d.com',
    password: '100'
}];

const getUsers = (req,res,next) => {
    res.json({ users: DUMMY_PLACES });  
    //user: DUMMY_PLACES is the response that will be sent back to the client when a GET request is made to the '/api/users' endpoint. 
    //It contains an array of user objects, which in this case is the DUMMY_PLACES array. This allows the client to retrieve a list of all users in the system.
};

const signup = (req, res, next) => {
    const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log(errors);  // in terminal it shows what error actually occureed.
            throw new HttpError('Invalid inputs passed, please check input', 422);
    }

    const { name, email, password } = req.body;
    
    // Check if the user already exists in the DUMMY_PLACES array
    const hasUser = DUMMY_PLACES.find(u => u.email === email);
    if (hasUser) {
        throw new HttpError('Could not create user, email already exists.', 422);
    }

    const createdUser = {
        id: uuidv4(),
        name, //short for name: name , email: email, etc
        email,  //this will be the data sent by the user in the request body when they sign up. We can access this data using req.body and destructure it to get the name, email, and password.
        password
    };

    DUMMY_PLACES.push(createdUser);
    res.status(201).json({user: createdUser}); //201 is status code for created.
    // user: createdUser is the response that will be sent back to the client after a successful signup. It contains the newly created user object, which includes the id, name, email, and password. 
    // This allows the client to have access to the user's information immediately after signing up.
};

const login = (req, res, next) => {
    const { email, password } = req.body;

    const identifiedUser = DUMMY_PLACES.find(u => u.email === email);
    if (!identifiedUser || identifiedUser.password !== password) {
        throw new HttpError('Could not identify user, credentials may be wrong.', 401);
    }
    
    res.json({message: 'Logged In'});
};

exports.getUsers = getUsers;
exports.signup = signup;
exports.login = login;