var mongoose = require("mongoose");

var Schema = mongoose.Schema;

var filmSchema = new Schema({
    title: String,
    description: String,
    year: String,
    imdbRating: Number,
    poster: String,
    images: [String],
    trailer: String
});

module.exports = mongoose.model("film", filmSchema);