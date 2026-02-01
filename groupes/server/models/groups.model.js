const mongoose = require('mongoose');

const groupShema = new mongoose.Schema({
    student: { 
        type: mongoose.Types.ObjectId, 
        required: true 
    },
    numberGroup: {
        type: Number,
        required: true
    }
});

module.exports = groupShema;

const dbConnection = require('../controllers/db.controller');

const Groups = dbConnection.model('Group', groupShema, 'groups');

module.exports.model = Groups;
