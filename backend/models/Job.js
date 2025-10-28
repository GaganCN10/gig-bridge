
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  slots: Number,
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Employer' },
  interested: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }]
});

module.exports = mongoose.model('Job', jobSchema);
