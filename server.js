const path = require('path');
const dotenv = require('dotenv');
// Load env vars FIRST before anything else
dotenv.config({ path: './config/config.env' });
const express = require('express');
const fileUpload = require('express-fileupload');
const cookieParser = require('cookie-parser');
const logger = require('./middleware/logger');
const morgan = require('morgan');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');
// Connect to database
connectDB();


// Route files
const bootcamps = require('./routes/bootcamps');
const courses = require('./routes/courses');
const app = express();


const auth = require('./routes/auth');



// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());


// development logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}


//Dev logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(logger);
}

// File uploading
app.use(fileUpload());


// Set static folder
app.use(express.static(path.join(__dirname, 'public')));


// Mount routers
app.use('/api/v1/bootcamps', bootcamps);
app.use('/api/v1/courses', courses);
app.use('/api/v1/auth', auth);



// Error Handler Middleware
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
const server = app.listen(
    PORT,
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);



// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
    server.close(() => process.exit(1));
});