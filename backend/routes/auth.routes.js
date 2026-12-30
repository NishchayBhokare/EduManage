const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');

router.post('/signup', async(req,res)=>{

    try{
         const {name, email, password} = req.body;

        if(!name || !email || !password){
            res.status(400).json({status:'Y', message:'All fields are required'});
        }

        const existingUser = await User.findOne({email});

        if(existingUser){
            res.status(400).json({status:'Y', message:"Email id already exist"});
        }

        const hashedPassword = await bcrypt.hash(password,10); //hasing the password. 
        //10 is the cost factor, and bcrypt internally generates a random salt and hashes the password 
        // using that salt and the specified cost factor. 

        const user = await User.create({
            name,
            email,
            password:hashedPassword
        });

        res.status(201).json({status:'Y', message:'User created successfully'});
    }
    catch(error){
        res.status(400).json({status:'N', message:`Internal server error, ${error}`});
    }
});


router.post('/login', async(req,res)=>{

    try{
        const {name, email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({status:'Y', message:'All fields are required'});
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({status:'Y', message:'Invalid credentials'});
        }

        const isMatch = await bcrypt.compare(password, user.password) //verifying password.

        if(!isMatch){
            return res.status(400).json({status:'Y', message:'Invalid credentials'});
        }

        //creating jwt token
        // jwt.sign() automatically generates the header, payload and signature.
        // jwt.sign() is used to generate and digitally sign a JSON Web Token (JWT) using a payload, 
        // a secret key or private key, and optional configuration such as token expiration time.
        const token = jwt.sign({
                user_id: user._id,
                name: user.name,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn:'1h'
            }
        );

        return res.status(200).json(
            {status:'Y', 
            message:'Login Successful', 
            token:token,
            user:{ id:user._id, name:user.name, email:user.email}
        });
    }
    catch(error){
        res.status(400).json({status:'N', message:`Internal server error, ${error}`});
    }

})

module.exports = router;