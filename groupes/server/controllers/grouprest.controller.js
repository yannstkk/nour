const path = require('path');

const Groups = require('../models/groups.model').model;

const allGroups = async (_, res) => {
  const allGroups = await Groups.find();
  res.status(200).json(allGroups);
}

const getGroup = async (req, res) => {
  const group = await Groups.findById(req.params.groupId);
  res.status(200).json(group);
} 

const createGroup = async (req, res) => {
  const newGroupData = { ...req.body };
  const newGroup = await Groups.create(newGroupData);
  res.status(201).json(newGroup);  
} 

const updateGroup = async (req, res) => {
  const updatedGroupData = { ...req.body };
  const updatedGroup = await Groups.findByIdAndUpdate(
    req.params.groupId,
    updatedGroupData,
    { new : true } 
  );
  res.status(201).json(updatedGroup);  
} 

const deleteGroup = async (req, res) => {
  await Groups.findByIdAndDelete( req.params.groupId );
  res.status(200).json(null);
}  

module.exports.allGroups = allGroups;
module.exports.getGroup = getGroup;
module.exports.createGroup = createGroup;
module.exports.updateGroup = updateGroup;
module.exports.deleteGroup = deleteGroup;