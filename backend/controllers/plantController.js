const Plant = require('../models/plant.js');

 // 1. Saare plants get karne ke liye ya search karne ke liye
 const getAllPlants = async (req, res) => {
    try {
      const { search } = req.query;
      let query = {};
  
      if (search) {
        query.name = { $regex: search, $options: 'i' };
      }
  
      const plants = await Plant.find(query);
      return res.status(200).json(plants);
    } catch (error) {
      return res.status(500).json({ message: 'Server Error', error: error.message });
    }
  };

// 2. Naya plant add karne ke liye (Taake test karne ke liye data ho)
const addPlant = async (req, res) => {
    try {
        // 🔒 Admin Lock: Sirf admin hi data save kar sake
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ message: "Access Denied: Sirf Admin hi plants config kar sakta hai!" });
        }
        
        const { name, scientificName, wateringFrequency, sunlight, description, imageUrl, variants } = req.body;

        const newPlant = await Plant.create({
            name,
            scientificName,
            wateringFrequency,
            sunlight,
            description,
            imageUrl,
            variants: variants || [] 
        });

        return res.status(201).json({ message: 'Plant Added Successfully!', plant: newPlant });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

module.exports = { getAllPlants, addPlant };