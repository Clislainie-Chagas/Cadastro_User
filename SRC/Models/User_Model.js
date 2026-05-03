const mongoose = require('mongoose');

const Schema = mongoose.Schema
const ObjectId = Schema.ObjectId;

const UsersSchema = new Schema({

    name: String,
    email: String,
    age: Number,
});

const User_Model = mongoose.model('Users', UsersSchema);

module.exports = User_Model;