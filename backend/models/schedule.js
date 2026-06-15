const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Kis user ka schedule hai
    plantName: { type: String, required: true },                                // Paudhe ka naam
    task: { type: String, required: true, default: 'Watering' },                // Kaam (Watering, Fertilizing)
    frequency: { type: String, required: true },                                // Kab kab (Daily, Weekly)
    lastDone: { type: Date, default: Date.now },                                // Aakhri dafa kab kiya tha
    nextDue: { type: Date, required: true }                                     // Agli dafa kab karna hai
}, { timestamps: true });

const Schedule = mongoose.model('Schedule', scheduleSchema);
module.exports = Schedule;