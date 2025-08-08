const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        lowercase:true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    genre: {
        type: String,
        trim: true
    },
    publishedYear: {
        type: Number
    },
    availableCopies: {
        type: Number,
        default: 1
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    image:{
        type:String,

    }
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
