const Notice = require('../models/notice.model');

const createNotice = async(req,res)=>{

    try{
        const {title, description, date, category} = req.body;

        if(!title || !description || !date || !category){
            return res.status(400).json({status:'Y', message:'All fields are required'});
        }

        const newNotice = await Notice.create({
            title, 
            description,
            date,
            category
        });

        return res.status(201).json({status:'Y', message:'Notice is created'});
    }
    catch(error){

        return res.status(500).json({status:'Y', message:`Internal server error, ${error}`});
    }

}

const getNotice = async(req,res)=>{
    
    try{
        const notices = await Notice.find();

        if(!notices || notices.length == 0){
            return res.status(400).json({status:'Y', message:'No data Found'});
        }

        return res.status(200).json({status:'Y', message:'Success', data:notices});
    }
    catch(error){

        return res.status(500).json({status:'Y', message:`Internal server error, ${error}`});
    }
}

const deleteNotice = async(req,res)=>{

    const id = req.params.id;
    try{
        const deleteNotice = await Notice.findByIdAndDelete(id);

        if(!deleteNotice)
            return res.status(400).json({status:'Y', message:'No Notice Found'});

        return res.status(200).json({status:'Y', message:'Notice deleted Successfully'});
    }
    catch(error){
        return res.status(500).json({status:'Y', message:`Internal server error, ${error}`});
    }
}

const updateNotice = async(req,res)=>{
    const id = req.params.id;

    try{
        const {title, description, date, category} = req.body;

        if(!title || !description || !date || !category)
            return res.status(400).json({status:'Y', message:'All fields are required'});

        const notice = await Notice.findByIdAndUpdate(id,{
            title,
            description,
            date,
            category
        });

        if(!notice){
            return res.status(400).json({status:'Y', message:'No notice found'});
        }

        return res.status(200).json({status:'Y', message:"Updated successfully"});
    }
    catch(error){
        return res.status(500).json({status:'Y', message:`Internal server error, ${error}`});
    }
}


module.exports = {createNotice, getNotice, deleteNotice, updateNotice};