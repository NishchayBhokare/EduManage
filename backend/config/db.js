const mongoose = require('mongoose');

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI,{})
        // Passing an empty object means we are not providing any custom configuration and 
        // want Mongoose to use its default connection settings.
        console.log('Mongodb Connected Successfully');
    }
    catch(error){
        console.log('Mongodb Connection Failed',error.message);
        process.exit(1);
    }
};

module.exports = connectDB;