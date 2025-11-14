const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  name: String,
  designation: String,
  block: String,
  floor: String,
  photoUrl: String // optional, provide URLs or leave empty
});

module.exports = mongoose.model('Faculty', facultySchema);
