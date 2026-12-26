const Gallery = require('../models/gallery.model');

const getGallery = async(req,res)=>{

    try{
        const gallery = await Gallery.find();

        if(!gallery || gallery.length == 0) 
            return res.status(400).json({status:'Y', message:'Data not found'});

        return res.status(200).json({status:'Y', message:'Success', data:gallery});
    }
    catch(error){
        return res.status(500).json({status:'N', message:`Internal server error, ${error}`});
    }
    
}

const createGallery = async(req,res)=>{

    try{
        const {title, imagesUrl, date} = req.body;

        if(!title || !imagesUrl || !date){
            return res.status(400).json({status:'Y', message:'All fileds are required'});
        }

        const gallery = await Gallery.create({
            title,
            imagesUrl,
            date
        })

        return res.status(201).json({status:'Y', message:'Gallery created successfully'});
    }
    catch(error){
    return res.status(500).json({status:'N', message:`Internal server error, ${error}`});
    }
 
}

const deleteGallery = async(req,res)=>{
    const id = req.params.id;

    try{
        const gallery = await Gallery.findByIdAndDelete(id);

        if(!gallery){
            return res.status(400).json({status:'Y', message:'No data found'});
        }

        return res.status(200).json({status:'Y', message:'Gallery deleted successfully'});
    }
    catch(error){
        return res.status(500).json({status:'N', message:`Internal server error, ${error}`})
    }
}

const updateGallery = async(req,res)=>{
    const id = req.params.id;

    try{
        const {title, imagesUrl, date} = req.body;

        const gallery = await Gallery.findByIdAndUpdate(id,{
            title,
            imagesUrl,
            date
        });

        if(!gallery){
            return res.status(400).json({status:'Y', message:'No gallery found'});
        }

        return res.status(200).json({status:'Y', message:'Updated Successfully', data:gallery});
    }
    catch(error){

        return res.status(500).json({status:'N', message:`Internal server error, ${error}`});
    }
}


module.exports = {getGallery, createGallery, deleteGallery, updateGallery};