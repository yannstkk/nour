const mongoose = require('mongoose');

const studentShema = new mongoose.Schema({
    name: { 
        type: String,
        required: true,
        trim: true,
        set: v => v.trim().toUpperCase()
    },

    firstNames: {
        type: [String],
        set: prenoms => {
          if( Array.isArray(prenoms)) return prenoms;
          if (typeof prenoms === 'string') {
            return prenoms
                .split(',')
                .map(p => {
                const trim = p.trim();
                return trim.charAt(0).toUpperCase() + trim.slice(1).toLowerCase();
                });
         }
         return [];
        },
        get: prenoms => prenoms.join(', ')
    },

    studentNumber: { 
        type: String, 
        unique: true 
    }
});

module.exports = studentShema;

const dbConnection = require('../controllers/db.controller');

const Students = dbConnection.model('Student', studentShema, 'students');

module.exports.model = Students;
