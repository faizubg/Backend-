 const express = require('express');
const { getBootcamps, getBootcamp, createBootcamp, updateBootcamp, deleteBootcamp, bootcampPhotoUpload } = require('../controllers/bootcamps');

const Bootcamp = require('../models/Bootcamp');
const advancedResults = require('../middleware/advancedResults');

// include other resource routers
const courseRouter = require('./courses');


//where we initialize the router
 const router = express.Router();

 // Re-route into other resource routers
router.use('/:bootcampId/courses', courseRouter);


router.route('/:id/photo').put(bootcampPhotoUpload);



router
.route('/')
.get(advancedResults(Bootcamp, 'courses'), getBootcamps)
.post(createBootcamp);

router
.route('/:id')
.get(getBootcamp)
.put(updateBootcamp)
.delete(deleteBootcamp);

 module.exports = router;