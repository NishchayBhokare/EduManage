const Contact = require('../models/contact.model');

const createContact = async(req,res)=>{ 

    try{
        const {name,email,phone,subject,message} = req.body;

        if(!name || !email || !phone || !subject || !message){
            return res.status(400).json({status:'Y', error:'All fields are required'});
        }


        //Method 1: to create record.
        const newContact = await Contact.create({
            name,
            email,
            phone,
            subject,
            message
        });

        //Method 2: Using save.

        // const newContact = await new contact({ //here new keyword is used, and create keyword is not required.
        //     name,
        //     email,
        //     phone,
        //     subject,
        //     message
        // });
        // await newContact.save(); 

        return res.status(201).json({status:'Y', message:'Thank you! We will connect you ASAP!'})
    }
    catch(error){
        console.log(error);
        return res.status(500).json({status:'N', error: `Internal Server Error: ${error}`});
    }
};

const getContacts = async(req,res)=>{
    try{

        const contactList = await Contact.find();

        if(!contactList){
            return res.status(400).json({status:'Y', message:'No data found'});
        }

        return res.status(200).json({status:'Y', message:'Success', data:contactList}); 
    }
    catch(error){
        console.log(error);
        return res.status(500).json({status:'N', error:`Internal Server Error: ${error}`})
    }
}

// exports.deleteContact -> this is another way to export.
const deleteContact = async(req,res)=>{
    const id = req.params.id;

    try{
        const contact = await Contact.findByIdAndDelete(id);

        if(!contact || contact.length == 0){
            return res.status(400).json({status:'Y', message:'No contact Found'});
        }

        return res.status(200).json({status:'Y', message:'Contact deleted successfully'});
    }
    catch(error){
        console.log(error);
        return res.status(500).json({status:'N', error:`Internal Server Error: ${error}`});
    }
}

module.exports = {createContact, getContacts, deleteContact};