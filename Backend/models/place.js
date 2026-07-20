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
    creator: { type: String, required: true }
});

module.exports = mongoose.model('Place', placeSchema);

//model is a constructor function that creates a new document in the database. 
//It takes two arguments: the name of the model and the schema that defines the structure of the document. In this case, we are creating a model called 'Place' that uses the 'placeSchema' to define the structure of the documents in the 'places' collection in the database.