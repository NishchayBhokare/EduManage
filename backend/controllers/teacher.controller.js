const Teacher = require('../models/teacher.model');

const createTeacher = async(req,res)=>{

    try{
        const {name, subject, designation, bio, image} = req.body;

        if(!name || !subject || !designation || !bio || !image){
            return res.status(400).json({status:'Y', message:'All fields are required'});
        }

        const newTeacher = await Teacher.create({
            name,
            subject,
            designation,
            bio, 
            image
        });

        return res.status(201).json({status:'Y', message:'Teacher created successfully'});
    }
    catch(error){

        return res.statsu(500).json({status:'N', message:`Internal server error, ${error}`});
    }
}


const getTeachers = async(req,res)=>{

    try{

        const teachers = await Teacher.find();

        if(!teachers || teachers.length == 0)
            return res.status(400).json({status:'Y', message:'No data found'});
        
        return res.status(200).json({status:'Y', message:'Successfull', data:teachers});
    }
    catch(error){
        return res.statsu(500).json({status:'N', message:`Internal server error, ${error}`});
    }
}

const deleteTeacher = async(req,res)=>{
    const id = req.params.id;
    try{
        const teacher = await Teacher.findByIdAndDelete(id);

        if(!teacher){
            return res.status(400).json({status:'Y', message:'Teacher is not found'});
        }

        return res.status(200).json({status:'Y', message:'Teacher deleted successfully'});
    }
    catch(error){
        return res.status(500).json({status:'N', message:`Internal server error, ${error}`});
    }
}

const updateTeacher = async(req,res)=>{
    const id = req.params.id;

    try{
        const {name, subject, designation, bio, image} = req.body;

        if(!name || !subject || !designation || !bio || !image){
            return res.status(400).json({status:'Y', message:'All fields are required'});
        }

        const teacher = await Teacher.findByIdAndUpdate(id,{
            name,
            subject,
            designation, 
            bio,
            image
        });

        if(!teacher){
            return res.status(400).json({status:'Y', message:'Teacher is not found'});
        }

        return res.status(200).json({status:'Y', message:'Updated successfully', data:teacher});
    }
    catch(error){
        return res.status(500).json({status:'N', message:`Internal server error, ${error}`});
    }
}


module.exports = {createTeacher, getTeachers , updateTeacher, deleteTeacher};