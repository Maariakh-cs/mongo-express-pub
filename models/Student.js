const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String
}, { collection: 'students' }); // Explicitly set collection name

module.exports = mongoose.model('Student', studentSchema);
