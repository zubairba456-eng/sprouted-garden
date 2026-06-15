const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    scientificName: { type: String },
    wateringFrequency: { type: String, required: true }, // e.g., "Once a week"
    sunlight: { type: String, required: true },          // e.g., "Full Sun", "Partial Shade"
    description: { type: String },
    imageUrl: { type: String },                           // Agar paudhe ki photo lagani ho
    variants: [
      {
        size: { type: String, default: '' },
        waterRequirement: { type: String, default: '' },
        sunlightRequirement: { type: String, default: '' }
      }
    ],
}, { timestamps: true });

const Plant = mongoose.model('Plant', plantSchema);
module.exports = Plant;