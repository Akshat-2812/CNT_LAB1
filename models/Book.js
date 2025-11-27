const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  price: Number,
  cover: String,
  description: String,
  genre: String,
  createdAt: {type: Date, default: Date.now}
});
module.exports = mongoose.model('Book', bookSchema);
