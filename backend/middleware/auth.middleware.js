
const jwt = require('jsonwebtoken');

const authMiddleware = (req,res,next)=>{

    const authHeader = req.header('Authorization'); //to get authheader
    console.log(authHeader);

    const token = authHeader && authHeader.split(' ')[1]; //we're getting response like, Authorization:'bearer token_string'
    //so splitting based on space and after that take 1 based string which is token string.
    
    if(!token){
        res.status(401).json({error:'Access denied, Token is missing'});
    }

    try{
        // jwt.verify() is used when we need to validate a token and trust its information
        //and it return decoded payload.
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        req.user = decoded; 
        // We assign decoded to req.user so that the authenticated user's information is 
        // available to subsequent middleware and controllers without verifying the JWT again.
    }
    catch(error){
        console.log('JWT verification error');
        res.status(400).json({error:`Invalid token', ${error}`});
    }

    next();
}


module.exports = authMiddleware;