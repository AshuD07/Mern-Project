const fs = require('fs');
const path = require('path');

const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

// Import places routes from the routes folder
const placesRoutes = require('./routes/places-routes');
const usersRoutes = require('./routes/users-routes');
const HttpError = require('./models/http-error');


const app = express();

app.use(bodyParser.json());

app.use('/uploads/images', express.static(path.join('uploads', 'images'))); // this line of code is used to serve static files from the 'uploads/images' directory. 
// This means that any files in that directory can be accessed directly via a URL. For example, if there is an image file named 'example.jpg' in the 'uploads/images' directory, it can be accessed at 'http://localhost:5000/uploads/images/example.jpg'. 

app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader(
        "Access-Control-Allow-Headers", 
        "Origin, X-Requested-With, Content-Type, Accept, Authorization" );
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE')
    next();
})

// /api/places is a prefix for all the routes defined in places-routes.js. This means that if a request is made to '/api/places', it will be handled by the routes defined in places-routes.js.
app.use('/api/places',placesRoutes); // This means that if a request is made to '/api/places', it will be handled by the routes defined in places-routes.js.

app.use('/api/users', usersRoutes);


app.use((req,res,next) =>{
 const error = new HttpError('Could not find this route', 404);
 throw error;
}); //this error will be thrown if the request is made to a route that is not defined in the application. 
// This middleware function will be executed if none of the routes defined above it match the incoming request. It creates a new instance of the HttpError class with a message and a status code of 404 (Not Found) and throws it. This will trigger the error handling middleware defined below.

//Error Handling
// this function will be executed if any middlewares above will yield an error.
app.use((error, req, res, next) => {
    if(req.file){
        fs.unlink(req.file.path, () =>{
            console.log(error);
        });
    }

    if (res.headerSent) {
        return next(error);  //it is important to check if the response headers have already been sent. If they have, it means that a response has already been sent to the client, and we should not attempt to send another response. In this case, we call next(error) to pass the error to the next error handling middleware.
    }
    res.status(error.code || 500); //if the error object has a code property, we use that as the status code for the response. If not, we default to a status code of 500, which indicates an internal server error.
    res.json({ message: error.message || 'An unknown error occurred!' }); //we send a JSON response with a message property. If the error object has a message property, we use that as the message. If not, we default to a generic error message.

});

mongoose
.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.vkeoiya.mongodb.net/${process.env.DB_NAME}?appName=Cluster0`)
.then(() =>{    //if connection successful start backend server 
    app.listen(5000);
})
.catch(err =>{
    console.log(err);
});
 