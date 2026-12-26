const Event = require('../models/event.model');

const createEvent = async(req,res)=>{

    try{
        const {title,description,shortDescription,date,location} = req.body;

        if(!title || !description || !shortDescription || !date || !location){
            return res.status(400).json({'status':'Y', 'message':'All fileds are required'});
        }

        const newEvent = await Event.create({
            title,
            description,
            shortDescription,
            date,
            location
        });

        return res.status(201).json({'status':'Y', 'message':'Event created Successfully'});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({'status':'N', 'message':`Internal Server Error, ${error}`});
    }
}

const getEvents = async(req,res)=>{

    try{
         const eventList = await Event.find();

        if(!eventList){
            return res.status(400).json({'status':'Y', 'message':'No data Found'});
        }

        return res.status(200).json({'status':'Y', message:'Success', data:eventList});
    }
    catch(error){

        console.log(error);
        return res.status(500).json({'status':'N', 'message':`Internal Server Error, ${error}`});
    }
}

const deleteEvent = async(req,res)=>{

    const id = req.params.id;
    try{
        const event = await Event.findByIdAndDelete(id);

        if(!event){
            return res.status(400).json({'status':'Y', 'message':'No event Found'});
        }

        return res.status(200).json({'status':'Y', 'message':'Event deleted Successfully'});
    }
    catch(error){
        console.log(error);
        return res.statsu(500).json({'status':'N', 'message':`Internal Server Error, ${error}`})
    }
}

const updateEvent = async(req,res)=>{
    const id = req.params.id;

    try{
        const {title,description,shortDescription,date,location} = req.body;

        if(!title || !description || !shortDescription || !date || !location){
            return res.status(400).json({'status':'Y', 'message':'All fileds are required'});
        }

        const event = await Event.findByIdAndUpdate(id,{
            title,
            description,
            shortDescription,
            date,
            location
        })

        if(!event){
            return res.status(400).json({'status':'Y', 'message':'Event not found'});
        }

        return res.status(200).json({'status':'Y', 'message':'Event Updated Successfully', 'data':event});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({'status':'Y', 'message':`Internal Server Error, ${error}`})
    }
}
module.exports = {createEvent, getEvents, deleteEvent, updateEvent};