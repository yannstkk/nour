const Students = require('../models/students.model').model;

// Lire tous les étudiants 
const allStudents = async (_, res) => {
  const allStudents = await Students.find();
  res.status(200).json(allStudents);
}

// Lire un étudiant précis 
const getStudent = async (req, res) => {
  const student = await Students.findById(req.params.studentId);
  res.status(200).json(student);
} 

//Créer un étudiant 
const createStudent = async (req, res) => {
  const newStudentData = { ...req.body};
  const newStudent = await Students.create(newStudentData);
  res.status(201).json(newStudent);  
} 

//Modifier un étudiant
const updateStudent = async (req, res) => {
  const updatedStudentData = { ...req.body };
  const updatedStudent = await Students.findByIdAndUpdate(
    req.params.studentId,
    updatedStudentData,
    { new : true } 
  );
  res.status(201).json(updatedStudent);  
} 

//Supprimer un étudiant
const deleteStudent = async (req, res) => {
  await Students.findByIdAndDelete( req.params.studentId );
  res.status(200).json(null);
}  

module.exports.allStudents = allStudents;
module.exports.getStudent = getStudent;
module.exports.createStudent = createStudent;
module.exports.updateStudent = updateStudent;
module.exports.deleteStudent = deleteStudent;