const Schedule = require('../models/schedule.js');

// 1. Naya Schedule create karne ke liye
const createSchedule = async (req, res) => {
    try {
        const { user, plantName, task, frequency, nextDue } = req.body;

        const newSchedule = await Schedule.create({
            user,
            plantName,
            task,
            frequency,
            nextDue
        });

        return res.status(201).json({ message: 'Schedule Created Successfully!', schedule: newSchedule });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 2. Kisi specific user ke saare schedules get karne ke liye
const getUserSchedules = async (req, res) => {
    try {
        const { userId } = req.params;
        const schedules = await Schedule.find({ user: userId });
        return res.status(200).json(schedules);
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 3. Schedule ko delete karne ke liye
const deleteSchedule = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedSchedule = await Schedule.findByIdAndDelete(id);
        
        if (!deletedSchedule) {
            return res.status(404).json({ message: 'Schedule not found!' });
        }
        return res.status(200).json({ message: 'Schedule Deleted Successfully!' });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 4. Schedule ko update karne ke liye
const updateSchedule = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedSchedule = await Schedule.findByIdAndUpdate(id, req.body, { new: true });

        if (!updatedSchedule) {
            return res.status(404).json({ message: 'Schedule not found!' });
        }
        return res.status(200).json({ message: 'Schedule Updated Successfully!', schedule: updatedSchedule });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// Charo functions ko ek sath export kar rahe hain
module.exports = { createSchedule, getUserSchedules, deleteSchedule, updateSchedule };