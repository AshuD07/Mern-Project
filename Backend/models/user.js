const mongoose = require('mongoose');
const uniqueValidator = require('mongoose-unique-validator').default || require('mongoose-unique-validator');

const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },  // unique: true means that no two users can have the same email address. it ensures that each email address is unique in the database, preventing duplicate entries.
    password: { type: String, required: true, minlength: 6 },
    image: { type: String, required: true },
    places: [{ type: mongoose.Types.ObjectId, required: true, ref: 'Place' }],
}); //the places is an array because a user can have multiple places. 

userSchema.plugin(uniqueValidator);  // this line applies the uniqueValidator plugin to the userSchema. The uniqueValidator plugin is used to validate the uniqueness of fields marked as unique in the schema. In this case, it ensures that the email field is unique across all user documents in the database. If a duplicate email is attempted to be saved, it will trigger a validation error.

module.exports = mongoose.model('User', userSchema);