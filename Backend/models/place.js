const mongoose = require('mongoose');

const schema = mongoose.Schema;

const placeSchema = new schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },  //image will be stored in url. and url will be written in string 
    address: { type: String, required: true },
    location: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true },
    },
    creator: { type: mongoose.Types.ObjectId, required: true, ref: 'User' }  //ref: 'User' means that the creator field is a reference to the User model. it establishes a relationship between the Place model and the User model, allowing you to associate a place with a specific user in the database. The value of the creator field will be an ObjectId that corresponds to the _id of a user document in the users collection.
}); // 'mongoose.Types.ObjectId' is a special type provided by Mongoose that represents a unique identifier for documents in MongoDB. In this case, it is used to reference the User model, allowing you to associate a place with a specific user.

module.exports = mongoose.model('Place', placeSchema);

//model is a constructor function that creates a new document in the database. 
//It takes two arguments: the name of the model and the schema that defines the structure of the document. In this case, we are creating a model called 'Place' that uses the 'placeSchema' to define the structure of the documents in the 'places' collection in the database.