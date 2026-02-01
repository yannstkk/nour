const express = require('express');
const router = express.Router();

const controller = require('../controllers/studentrest.controller');

//Récupérer le liste de tous les étudiants 
router.get('/', controller.allStudents);
//Récupérer un étudiant en particulier à partir de son ID 
router.get('/:studentId', controller.getStudent);
//Ajouter un nouvel étudiant 
router.post('/', controller.createStudent);
//Modifier un étudiant (grâce à son ID)
router.put('/:studentId', controller.updateStudent);
//Supprimer un étudiant à partir de son ID 
router.delete('/:studentId', controller.deleteStudent);

module.exports = router;