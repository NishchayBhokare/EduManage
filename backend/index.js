const express = require('express');
const dotenv = require('dotenv');
dotenv.config({path:'./config/.env'});
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT;


const connectDB = require('./config/db') //configuring db path.
connectDB(); //connecting db.

//Middleware

// Morgan is a popular HTTP request logger middleware for Node.js. It simplifies the process of logging HTTP requests in a Node.js application by automatically generating logs for incoming requests.

app.use(morgan('dev'));
app.use(cors()); //to tell browser, any website on the internet is allowed to read responese from your backend.
app.use(express.json()); //reads incoming JSON request bodies and turns them into a regular JavaScript object on req.body


//Importing Routes
const contactRoutes = require('./routes/contact.routes');
const eventRoutes = require('./routes/event.routes');
const galleryRoutes = require('./routes/gallery.routes');
const noticeRoutes = require('./routes/notice.routes');
const teacherRoutes = require('./routes/teacher.routes');
const authRoutes = require('./routes/auth.routes');

//Using Routes
app.use('/api/contact',contactRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT,()=>{
    console.log(`Server running on port number ${PORT}`);
})


// just used for testing.
// app.get('/',(req,res)=>{
//     res.end('Hello world');
// })